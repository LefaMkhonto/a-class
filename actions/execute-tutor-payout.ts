"use server";

import { db } from "@/src/db";
import { eq, inArray } from "drizzle-orm";
import {
  classes,
  paymentsMade,
  tutors,
  studentLessonMembership,
} from "@/src/db/schema";
import { getTransaction } from "@/src/graphql/queries/get-transaction";
import {
  TUTOR_PAYOUT_DESCRIPTION_PREFIX,
  TutorPayoutPayload,
} from "@/actions/tutor-payout-types";

const COMPLETED_STATUSES = new Set([
  "COMPLETED",
  "PAID",
  "SETTLED",
  "DELIVERED",
]);

const parseTutorPayoutPayload = (description: string | null | undefined) => {
  if (
    !description ||
    !description.startsWith(TUTOR_PAYOUT_DESCRIPTION_PREFIX)
  ) {
    return null;
  }

  const payloadText = description.replace(TUTOR_PAYOUT_DESCRIPTION_PREFIX, "");
  try {
    const payload = JSON.parse(payloadText) as {
      type?: string;
      payouts?: TutorPayoutPayload[];
    };

    if (payload.type !== "TUTOR_PAYOUT" || !Array.isArray(payload.payouts)) {
      return null;
    }

    return payload.payouts;
  } catch (error) {
    console.error("Failed to parse tutor payout payload:", error);
    return null;
  }
};

export const executeTutorPayout = async (transactionId: string | null) => {
  try {
    if (!transactionId) {
      return { error: "Transaction ID is required" };
    }

    let transactionResult;
    try {
      transactionResult = (await getTransaction({ id: transactionId })) as {
        transaction: {
          id: string;
          title: string;
          description: string | null;
          status?: string | null;
        };
      };
    } catch (error) {
      console.error("Error getting tutor payout transaction:", error);
      return { error: "Error getting the transaction details" };
    }

    const status = transactionResult?.transaction?.status || null;
    if (status && !COMPLETED_STATUSES.has(status)) {
      return { error: `Transaction is not completed (status: ${status})` };
    }

    const payouts = parseTutorPayoutPayload(
      transactionResult?.transaction?.description,
    );

    if (!payouts || payouts.length === 0) {
      return { error: "No payout details found in transaction" };
    }

    const classIds = payouts.map((payout) => payout.classId);
    const memberships = await db.query.studentLessonMembership.findMany({
      where: inArray(studentLessonMembership.classes_id, classIds),
    });

    const membershipIds = memberships.map((membership) => membership.id);
    if (membershipIds.length === 0) {
      return { error: "No memberships found for payout classes" };
    }

    const existingPayments = await db.query.paymentsMade.findMany({
      where: inArray(paymentsMade.membership_id, membershipIds),
    });

    const alreadyProcessed = existingPayments.every(
      (payment) => payment.tradesafe_transaction_token === transactionId,
    );

    if (alreadyProcessed) {
      return { success: true, alreadyProcessed: true };
    }

    const now = new Date();
    const results: Array<{
      classId: string;
      success: boolean;
      error?: string;
    }> = [];

    for (const payout of payouts) {
      try {
        const classInfo = await db.query.classes.findFirst({
          where: eq(classes.id, payout.classId),
        });

        if (!classInfo) {
          results.push({
            classId: payout.classId,
            success: false,
            error: "Class not found",
          });
          continue;
        }

        const classMemberships = memberships.filter(
          (membership) => membership.classes_id === payout.classId,
        );

        const classMembershipIds = classMemberships.map(
          (membership) => membership.id,
        );

        const paymentsToUpdate = existingPayments.filter((payment) =>
          classMembershipIds.includes(payment.membership_id || ""),
        );

        for (const payment of paymentsToUpdate) {
          if (payment.tradesafe_transaction_token) {
            continue;
          }

          await db
            .update(paymentsMade)
            .set({
              tutor_rate_used: payout.tutorHourlyRate,
              total_tutor_payout:
                payment.hours_confirmed * payout.tutorHourlyRate,
              tradesafe_transaction_token: transactionId,
              updated_at: now.toISOString(),
            })
            .where(eq(paymentsMade.id, payment.id));
        }

        await db
          .update(tutors)
          .set({
            last_paid_amount: payout.amount,
            last_paid_date: now.toISOString(),
            updated_at: now.toISOString(),
          })
          .where(eq(tutors.id, payout.tutorId));

        results.push({ classId: payout.classId, success: true });
      } catch (error: any) {
        console.error(
          `Error processing tutor payout for class ${payout.classId}:`,
          error,
        );
        results.push({
          classId: payout.classId,
          success: false,
          error: error.message || "Failed to update payout",
        });
      }
    }

    const failed = results.filter((result) => !result.success);

    return {
      success: failed.length === 0,
      results,
      failed: failed.length > 0 ? failed : undefined,
    };
  } catch (error: any) {
    console.error("Error executing tutor payout:", error);
    return { error: error.message || "An error occurred" };
  }
};
