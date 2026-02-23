"use server";

import { db } from "@/src/db";
import { eq, inArray } from "drizzle-orm";
import {
  classes,
  paymentsMade,
  tutors,
  profiles,
  subjects,
  studentLessonMembership,
} from "@/src/db/schema";
import { createTutorBatchTransaction } from "@/src/graphql/mutations/create-tutor-batch-transaction";
import { checkoutLink } from "@/src/graphql/mutations/create-checkout-link";
import {
  TUTOR_PAYOUT_DESCRIPTION_PREFIX,
  TutorPayoutPayload,
} from "@/actions/tutor-payout-types";

// Hourly billing constants (ZAR)
const TUTOR_DEFAULT_HOURLY_RATE = 75;

interface PaymentDetail {
  classID: string;
  tutorName: string;
  subject: string;
  grade: number;
  hoursConfirmed: number;
  tutorHourlyRate: number;
  totalPayoutAmount: number;
  tutorId: string;
}

interface TutorPayoutDetail extends PaymentDetail {
  tutorToken: string;
}

const getTutorPayoutDetails = async (classIds: string[]) => {
  const paymentDetails: TutorPayoutDetail[] = [];
  const errors: string[] = [];

  for (const classID of classIds) {
    const classInfo = await db.query.classes.findFirst({
      where: eq(classes.id, classID),
    });

    if (!classInfo) {
      errors.push(`Class ${classID} not found`);
      continue;
    }

    const memberships = await db.query.studentLessonMembership.findMany({
      where: eq(studentLessonMembership.classes_id, classID),
    });

    const membershipIds = memberships.map((membership) => membership.id);

    if (membershipIds.length === 0) {
      errors.push(`Class ${classID} has no memberships for payout`);
      continue;
    }

    const flattenedPayments = await db.query.paymentsMade.findMany({
      where: inArray(paymentsMade.membership_id, membershipIds),
    });

    if (!flattenedPayments || flattenedPayments.length === 0) {
      errors.push(`Class ${classID} has no confirmed hours for payout`);
      continue;
    }

    const tutorInfo = await db.query.tutors.findFirst({
      where: eq(tutors.id, classInfo.tutor_id),
    });

    if (!tutorInfo) {
      errors.push(`Tutor not found for class ${classID}`);
      continue;
    }

    const tutorProfile = await db.query.profiles.findFirst({
      where: eq(profiles.id, tutorInfo.profile_id),
    });

    if (!tutorProfile) {
      errors.push(`Tutor profile not found for class ${classID}`);
      continue;
    }

    if (
      !tutorProfile.tradesafe_token ||
      tutorProfile.tradesafe_token === '""'
    ) {
      errors.push(
        `Tutor ${tutorProfile.name || "Unknown"} has no TradeSafe token`,
      );
      continue;
    }

    const subjectInfo = classInfo.subject
      ? await db.query.subjects.findFirst({
          where: eq(subjects.id, classInfo.subject),
        })
      : null;

    let totalHoursConfirmed = 0;
    const tutorHourlyRate =
      classInfo.tutor_hourly_rate_override ||
      tutorInfo.default_hourly_rate ||
      TUTOR_DEFAULT_HOURLY_RATE;

    for (const payment of flattenedPayments) {
      totalHoursConfirmed += payment.hours_confirmed || 0;
    }

    const totalPayoutAmount = totalHoursConfirmed * tutorHourlyRate;

    paymentDetails.push({
      classID,
      tutorName: tutorProfile.name || "Unknown Tutor",
      subject: subjectInfo?.label || classInfo.subject || "Unknown Subject",
      grade: classInfo.grade || 0,
      hoursConfirmed: totalHoursConfirmed,
      tutorHourlyRate,
      totalPayoutAmount,
      tutorId: classInfo.tutor_id,
      tutorToken: tutorProfile.tradesafe_token,
    });
  }

  return { paymentDetails, errors };
};

export const payTutorCheckout = async (input: {
  classIds: string[];
  tutorIds: string[];
  payoutAmounts: number[];
}) => {
  try {
    if (!Array.isArray(input.classIds) || input.classIds.length === 0) {
      return { error: "Invalid class IDs provided" };
    }

    const agentToken = process.env.TRADESAFE_AGENT_TOKEN;
    if (!agentToken) {
      return { error: "TradeSafe agent token is missing" };
    }

    if (
      input.classIds.length !== input.tutorIds.length ||
      input.classIds.length !== input.payoutAmounts.length
    ) {
      return { error: "Mismatched payout input lengths" };
    }

    const { paymentDetails, errors } = await getTutorPayoutDetails(
      input.classIds,
    );

    if (paymentDetails.length === 0) {
      return {
        error:
          errors.length > 0
            ? `No valid payments to process. Errors: ${errors.join(", ")}`
            : "No valid payments to process",
      };
    }

    const detailsByClassId = new Map(
      paymentDetails.map((detail) => [detail.classID, detail]),
    );

    for (let index = 0; index < input.classIds.length; index += 1) {
      const classId = input.classIds[index];
      const detail = detailsByClassId.get(classId);

      if (!detail) {
        return { error: `Class ${classId} has no payout details` };
      }

      const tutorId = input.tutorIds[index];
      if (tutorId && tutorId !== detail.tutorId) {
        return { error: `Tutor mismatch for class ${classId}` };
      }

      const expectedAmount = detail.totalPayoutAmount;
      const providedAmount = input.payoutAmounts[index];
      if (
        Number.isFinite(providedAmount) &&
        providedAmount !== expectedAmount
      ) {
        return { error: `Payout amount mismatch for class ${classId}` };
      }
    }

    const payoutsPayload: TutorPayoutPayload[] = paymentDetails.map(
      (detail) => ({
        classId: detail.classID,
        tutorId: detail.tutorId,
        amount: detail.totalPayoutAmount,
        hoursConfirmed: detail.hoursConfirmed,
        tutorHourlyRate: detail.tutorHourlyRate,
      }),
    );

    const totalValue = paymentDetails.reduce(
      (sum, detail) => sum + detail.totalPayoutAmount,
      0,
    );

    const parties = [
      {
        token: agentToken,
        role: "BUYER" as const,
      },
      ...paymentDetails.map((detail) => ({
        token: detail.tutorToken,
        role: "SELLER" as const,
      })),
      {
        token: agentToken,
        role: "AGENT" as const,
        fee: 0,
        feeType: "FLAT" as const,
        feeAllocation: "SELLER" as const,
      },
    ];

    const allocations = paymentDetails.map((detail) => ({
      title: "Tutor payout",
      description: `Payout for class ${detail.classID}`,
      value: detail.totalPayoutAmount,
      daysToDeliver: 100,
      daysToInspect: 100,
    }));

    const description = `${TUTOR_PAYOUT_DESCRIPTION_PREFIX}${JSON.stringify({
      type: "TUTOR_PAYOUT",
      payouts: payoutsPayload,
    })}`;

    let transactionResult;
    try {
      transactionResult = (await createTutorBatchTransaction({
        title: "TUTOR_PAYOUT",
        description,
        value: totalValue,
        buyerToken: agentToken,
        agentToken: agentToken,
        agentFee: 0,
        parties,
        allocations,
      })) as { transactionCreate: { id: string } };
    } catch (error) {
      console.error("Error creating tutor payout transaction:", error);
      return { error: "Failed to create payout transaction" };
    }

    let checkoutLinkResult;
    try {
      checkoutLinkResult = (await checkoutLink({
        transactionId: transactionResult.transactionCreate.id,
      })) as { checkoutLink: string };
    } catch (error) {
      console.error("Error creating tutor payout checkout link:", error);
      return { error: "Failed to create payout checkout link" };
    }

    return {
      success: true,
      checkoutLink: checkoutLinkResult.checkoutLink,
      total: totalValue,
      payoutCount: paymentDetails.length,
    };
  } catch (err: any) {
    console.error("Error paying tutors:", err);
    return { error: err.message || "An error occurred" };
  }
};

export const payManyTutors = async (classIds: string[]) => {
  const preview = await getPaymentPreview(classIds);

  if (preview.error) {
    return { error: preview.error };
  }

  const details = preview.paymentDetails || [];
  const tutorIds = details.map((detail) => detail.tutorId);
  const payoutAmounts = details.map((detail) => detail.totalPayoutAmount);

  return payTutorCheckout({
    classIds,
    tutorIds,
    payoutAmounts,
  });
};

// Helper function to get payment preview without processing
export const getPaymentPreview = async (classIds: string[]) => {
  try {
    const { paymentDetails } = await getTutorPayoutDetails(classIds);

    const previewDetails: PaymentDetail[] = paymentDetails.map((detail) => ({
      classID: detail.classID,
      tutorName: detail.tutorName,
      subject: detail.subject,
      grade: detail.grade,
      hoursConfirmed: detail.hoursConfirmed,
      tutorHourlyRate: detail.tutorHourlyRate,
      totalPayoutAmount: detail.totalPayoutAmount,
      tutorId: detail.tutorId,
    }));

    return { success: true, paymentDetails: previewDetails };
  } catch (error: any) {
    return { error: error.message };
  }
};
