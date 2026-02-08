"use server";

import { db } from "@/src/db";
import { eq, inArray } from "drizzle-orm";
import {
  studentLessonMembership,
  classes,
  students,
  tutors,
  profiles,
} from "@/src/db/schema";
import { createTransaction } from "@/src/graphql/mutations/create-transaction";
import { checkoutLink } from "@/src/graphql/mutations/create-checkout-link";

const LESSON_PRICE = 250;
const AGENT_FEE_PER_LESSON = 100;
const TRANSACTION_FEE = 11.5;
const PAYMENT_METHOD_FEE_PERCENT = 0.035; // 3.5%

export const checkout = async (values: any) => {
  try {
    // Get all memberships for students belonging to the parent
    const parentStudents = await db.query.students.findMany({
      where: eq(students.profile_id, values.userID),
    });

    if (!parentStudents || parentStudents.length === 0) {
      return { error: "No students found for this parent" };
    }

    const studentIds = parentStudents.map((s) => s.id);

    const results: Array<{
      membershipId: string;
      success?: boolean;
      amount?: number;
      error?: string;
    }> = [];
    const selectedMembershipIds: string[] = [];
    let totalLessons = 0;
    const tutorProfileIds = new Set<string>();

    // Get all memberships for parent's students
    const allMemberships = await db.query.studentLessonMembership.findMany({
      where: inArray(studentLessonMembership.student_id, studentIds),
    });

    // Process each membership
    for (const membership of allMemberships) {
      const membershipId = membership.id;
      const noLessons = Number(values[membershipId]);

      if (noLessons && noLessons > 0) {
        // Get class info for this membership
        const classInfo = await db.query.classes.findFirst({
          where: eq(classes.id, membership.classes_id),
        });

        if (!classInfo) {
          results.push({
            membershipId,
            error: "Class not found",
          });
          continue;
        }

        const tutor = await db.query.tutors.findFirst({
          where: eq(tutors.id, membership.tutor_id),
        });

        if (!tutor?.profile_id) {
          results.push({
            membershipId,
            error: "Tutor not found",
          });
          continue;
        }

        totalLessons += noLessons;
        selectedMembershipIds.push(membershipId);
        tutorProfileIds.add(tutor.profile_id);

        results.push({
          membershipId,
          success: true,
          amount: noLessons * LESSON_PRICE,
        });
      }
    }

    if (selectedMembershipIds.length === 0) {
      return { error: "Please select at least one lesson" };
    }

    if (tutorProfileIds.size > 1) {
      return {
        error:
          "You can only pay lessons for one tutor at a time. Please split your payment.",
      };
    }

    const buyerProfile = await db.query.profiles.findFirst({
      where: eq(profiles.id, values.userID),
    });

    if (!buyerProfile?.tradesafe_token) {
      return { error: "Buyer tradesafe token not found" };
    }

    const [sellerProfileId] = Array.from(tutorProfileIds);
    const sellerProfile = sellerProfileId
      ? await db.query.profiles.findFirst({
          where: eq(profiles.id, sellerProfileId),
        })
      : null;

    if (!sellerProfile?.tradesafe_token) {
      return { error: "Seller tradesafe token not found" };
    }

    const total = totalLessons * LESSON_PRICE;
    const paymentMethodFee =
      Math.round(total * PAYMENT_METHOD_FEE_PERCENT * 100) / 100;
    const totalPayment = total + paymentMethodFee + TRANSACTION_FEE;
    const totalWithFees = total + paymentMethodFee + TRANSACTION_FEE;
    const agentFee =
      totalLessons * AGENT_FEE_PER_LESSON + paymentMethodFee + TRANSACTION_FEE;

    let transactionResult;
    try {
      // Create description with membership IDs AND lesson counts
      const descriptionParts = selectedMembershipIds.map((id) => {
        const lessonCount = Number(values[id]);
        return `${id}:${lessonCount}`;
      });

      transactionResult = (await createTransaction({
        title: "Ordering lessons",
        description: descriptionParts.join(",") || "No description available",
        value: totalPayment,
        buyerToken: buyerProfile.tradesafe_token,
        sellerToken: process.env.TRADESAFE_AGENT_TOKEN!,
        agentToken: process.env.TRADESAFE_AGENT_TOKEN!,
        agentFee: agentFee,
      })) as { transactionCreate: { id: string } };
    } catch (error) {
      console.error("Error creating transaction:", error);
      return { error: true };
    }

    let checkoutLinkResult;
    try {
      checkoutLinkResult = (await checkoutLink({
        transactionId: transactionResult.transactionCreate.id,
      })) as { checkoutLink: string };
    } catch (error) {
      console.error("Error creating checkout link:", error);
      return { error: true };
    }

    return {
      success: true,
      checkoutLink: checkoutLinkResult.checkoutLink,
      total: totalWithFees,
      transactionFee: TRANSACTION_FEE,
      paymentMethodFee: paymentMethodFee,
      agentFee: agentFee,
    };
  } catch (error: any) {
    console.error("Error in checkout:", error);
    return { error: error.message || "An error occurred" };
  }
};
