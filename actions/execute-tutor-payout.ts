"use server";

import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import {
  classes,
  paymentsMade,
  tutors,
  studentLessonMembership,
} from "@/src/db/schema";
import { getTransaction } from "@/src/graphql/queries/get-transaction";
import { allocationAcceptDelivery } from "@/src/graphql/mutations/allocation-accept-delivery";
import { allocationStartDelivery } from "@/src/graphql/mutations/allocation-start-delivery";
import {
  TUTOR_PAYOUT_DESCRIPTION_PREFIX,
  TutorPayoutPayload,
} from "@/actions/tutor-payout-types";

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
          state?: string | null;
          allocations: Array<any>;
        };
      };
    } catch (error) {
      console.error("Error getting tutor payout transaction:", error);
      return { error: "Error getting the transaction details" };
    }

    const payouts = parseTutorPayoutPayload(
      transactionResult?.transaction?.description,
    );

    if (!payouts || payouts.length === 0) {
      return { error: "No payout details found in transaction" };
    }

    const existingPayments = await db.query.paymentsMade.findMany({
      where: eq(paymentsMade.tradesafe_transaction_token, transactionId),
    });

    const alreadyProcessed =
      existingPayments.length > 0 && existingPayments.length >= payouts.length;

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

        const alreadyLogged = existingPayments.some(
          (payment) =>
            payment.tutor_id === payout.tutorId &&
            payment.subject === classInfo.subject &&
            payment.grade === (classInfo.grade || 0) &&
            payment.amount === payout.amount,
        );

        await db
          .update(tutors)
          .set({
            last_paid_amount: payout.amount,
            last_paid_date: now.toISOString(),
            updated_at: now.toISOString(),
          })
          .where(eq(tutors.id, payout.tutorId));

        if (!alreadyLogged) {
          await db.insert(paymentsMade).values({
            tutor_id: payout.tutorId,
            membership_id: null,
            subject: classInfo.subject || undefined,
            grade: classInfo.grade || 0,
            hours_confirmed: payout.hoursConfirmed,
            tutor_rate_used: payout.tutorHourlyRate,
            total_tutor_payout: payout.amount,
            amount: payout.amount,
            tradesafe_transaction_token: transactionId,
            created_at: now.toISOString(),
            updated_at: now.toISOString(),
          });
        }

        await db
          .update(classes)
          .set({
            hours_completed: 0,
            updated_at: now.toISOString(),
          })
          .where(eq(classes.id, payout.classId));

        // Update student memberships for this class
        const memberships = await db.query.studentLessonMembership.findMany({
          where: eq(studentLessonMembership.classes_id, payout.classId),
        });

        for (const membership of memberships) {
          const newHoursBooked = Math.max(
            0,
            membership.number_of_hours_booked -
              membership.number_of_hours_completed,
          );

          await db
            .update(studentLessonMembership)
            .set({
              number_of_hours_booked: newHoursBooked,
              number_of_hours_completed: 0,
              updated_at: now.toISOString(),
            })
            .where(eq(studentLessonMembership.id, membership.id));
        }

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

    // Confirm the TradeSafe transaction
    try {
      await allocationStartDelivery({
        id: transactionResult?.transaction?.allocations?.[0]?.id,
      });
      await allocationAcceptDelivery({
        id: transactionResult?.transaction?.allocations?.[0]?.id,
      });
    } catch (error) {
      console.error("Error confirming TradeSafe transaction:", error);
      return { error: "Transaction failed." };
    }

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
