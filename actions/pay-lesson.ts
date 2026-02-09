"use server";

import { db } from "@/src/db";
import { eq, inArray } from "drizzle-orm";
import {
  recievedPay,
  studentLessonMembership,
  classes,
  profiles,
} from "@/src/db/schema";
import { getTransaction } from "@/src/graphql/queries/get-transaction";
import { allocationAcceptDelivery } from "@/src/graphql/mutations/allocation-accept-delivery";
import { allocationStartDelivery } from "@/src/graphql/mutations/allocation-start-delivery";

const LESSON_PRICE = 250;

export const payLesson = async (transactionID: string | null | undefined) => {
  try {
    if (!transactionID) {
      return { error: "Transaction ID is required" };
    }

    let TransactionResults;
    try {
      TransactionResults = (await getTransaction({ id: transactionID })) as {
        transaction: {
          id: string;
          parties: Array<any>;
          title: string;
          description: string;
          allocations: Array<any>;
        };
      };
    } catch (error) {
      console.error("Error getting transaction:", error);
      return { error: "Error getting the transaction details" };
    }

    const description = TransactionResults?.transaction?.description;
    if (!description) {
      return { error: "No membership data found in transaction" };
    }

    // Parse membership IDs with lesson counts from format: "id1:count1,id2:count2,id3:count3"
    const membershipMap = new Map<string, number>();

    description
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0)
      .forEach((item) => {
        const [id, count] = item.split(":");
        if (id && count) {
          membershipMap.set(id.trim(), parseInt(count.trim(), 10));
        }
      });

    if (membershipMap.size === 0) {
      return { error: "No memberships to process" };
    }

    const membershipIdArray = Array.from(membershipMap.keys());

    const parties = TransactionResults?.transaction?.parties ?? [];
    const buyer = parties.find((p: any) => p.role === "BUYER");

    const buyerTransactionId = buyer?.details?.tokenId;
    if (!buyerTransactionId) {
      return { error: "Buyer information not found in transaction" };
    }

    // Find the buyer profile by tradesafe token
    const buyerProfile = await db.query.profiles.findFirst({
      where: eq(profiles.tradesafe_token, buyerTransactionId),
    });

    if (!buyerProfile?.id) {
      return { error: "Buyer profile not found" };
    }

    const now = new Date();
    const results = [];

    // Get all requested memberships
    const allMemberships = await db.query.studentLessonMembership.findMany({
      where: inArray(studentLessonMembership.id, membershipIdArray),
    });

    if (allMemberships.length === 0) {
      return { error: "No memberships found for the provided IDs" };
    }

    // Process each membership
    for (const membership of allMemberships) {
      try {
        // Get the specific lesson count for this membership
        const noLessonsPerMembership = membershipMap.get(membership.id) || 0;

        if (noLessonsPerMembership <= 0) {
          results.push({
            membershipId: membership.id,
            error: "Invalid lesson count for this membership",
          });
          continue;
        }

        // Get class info for this membership
        const classInfo = await db.query.classes.findFirst({
          where: eq(classes.id, membership.classes_id),
        });

        if (!classInfo) {
          results.push({
            membershipId: membership.id,
            error: "Class not found",
          });
          continue;
        }

        // Create payment record
        await db.insert(recievedPay).values({
          parent_id: buyerProfile.id,
          subject: classInfo.subject,
          grade: classInfo.grade || 0,
          student_id: membership.student_id,
          number_of_lessons_booked: noLessonsPerMembership,
          amount: noLessonsPerMembership * LESSON_PRICE,
          membership_id: membership.id,
          tradesafe_transaction_token: transactionID,
          created_at: now.toISOString(),
          updated_at: now.toISOString(),
        });

        // Update membership record with correct lesson count
        await db
          .update(studentLessonMembership)
          .set({
            number_of_lessons_booked:
              membership.number_of_lessons_booked -
              membership.number_of_lessons_comp +
              noLessonsPerMembership,
            number_of_lessons_comp: 0,
            updated_at: now.toISOString(),
          })
          .where(eq(studentLessonMembership.id, membership.id));

        results.push({
          membershipId: membership.id,
          success: true,
          amount: noLessonsPerMembership * LESSON_PRICE,
          lessons: noLessonsPerMembership,
        });
      } catch (error: any) {
        results.push({
          membershipId: membership.id,
          error: error.message || "Payment processing failed",
        });
      }
    }
    // Confirm the TradeSafe transaction
    try {
      await allocationStartDelivery({
        id: TransactionResults?.transaction?.allocations?.[0]?.id,
      });
      await allocationAcceptDelivery({
        id: TransactionResults?.transaction?.allocations?.[0]?.id,
      });
    } catch (error) {
      console.error("Error confirming TradeSafe transaction:", error);
      return { error: "Transaction failed." };
    }

    return { success: true, results };
  } catch (error: any) {
    console.error("Error in payLesson:", error);
    return { error: error.message || "An error occurred" };
  }
};
