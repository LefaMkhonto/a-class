"use server";

import { getTransaction } from "@/src/graphql/queries/get-transaction";
import { payLesson } from "@/actions/pay-lesson";
import { executeTutorPayout } from "@/actions/execute-tutor-payout";
import { TUTOR_PAYOUT_DESCRIPTION_PREFIX } from "@/actions/tutor-payout-types";

const detectTransactionType = (transaction: {
  title?: string | null;
  description?: string | null;
}) => {
  if (transaction.title === "TUTOR_PAYOUT") {
    return "TUTOR_PAYOUT";
  }

  if (
    transaction.description &&
    transaction.description.startsWith(TUTOR_PAYOUT_DESCRIPTION_PREFIX)
  ) {
    return "TUTOR_PAYOUT";
  }

  return "LESSON_PAYMENT";
};

export const processPaymentSuccess = async (transactionId: string | null) => {
  if (!transactionId) {
    return { error: "Missing transactionId" };
  }

  let transactionResult;
  try {
    transactionResult = (await getTransaction({ id: transactionId })) as {
      transaction: {
        title?: string | null;
        description?: string | null;
      };
    };
  } catch (error) {
    console.error("Error loading transaction for success:", error);
    return { error: "Failed to load transaction" };
  }

  const transactionType = detectTransactionType(transactionResult.transaction);

  if (transactionType === "TUTOR_PAYOUT") {
    const result = await executeTutorPayout(transactionId);

    if (result.error) {
      return { error: result.error, transactionType };
    }

    return {
      success: true,
      transactionType,
      alreadyProcessed: result.alreadyProcessed || false,
    };
  }

  const result = await payLesson(transactionId);
  if ("error" in result && result.error) {
    return { error: result.error, transactionType };
  }

  return { success: true, transactionType };
};
