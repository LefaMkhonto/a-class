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

// Hourly billing model in ZAR
const STUDENT_HOURLY_RATE = 125; // R125 per hour
const TUTOR_HOURLY_RATE = 75; // R75 per hour (default)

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

    // Parse membership IDs with hour counts from format: "id1:hours1,id2:hours2,id3:hours3"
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
        // Get the specific hour count for this membership
        const hoursBooked = membershipMap.get(membership.id) || 0;

        if (hoursBooked <= 0) {
          results.push({
            membershipId: membership.id,
            error: "Invalid hour count for this membership",
          });
          continue;
        }

        // Get class info for this membership to determine duration and rates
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

        // Determine student hourly rate
        const specialCase =
          membership.special_case || classInfo.special_case || "";
        const studentRateOverride =
          membership.price_override || classInfo.price_override || 0;
        const studentHourlyRate =
          studentRateOverride > 0 ? studentRateOverride : STUDENT_HOURLY_RATE;

        if (specialCase && studentHourlyRate <= 0) {
          results.push({
            membershipId: membership.id,
            error: "Special case hours require a valid price override",
          });
          continue;
        }

        // Calculate total student charge
        const totalStudentCharge = hoursBooked * studentHourlyRate;

        // Create payment record with audited rates and hours
        await db.insert(recievedPay).values({
          parent_id: buyerProfile.id,
          subject: classInfo.subject,
          grade: classInfo.grade || 0,
          student_id: membership.student_id,
          number_of_hours_booked: hoursBooked,
          hours_confirmed: hoursBooked,
          amount: totalStudentCharge,
          price_per_hour: studentHourlyRate,
          student_rate_used: studentHourlyRate,
          total_student_charge: totalStudentCharge,
          total_tutor_payout: 0, // Will be set when tutor payment is processed
          tutor_rate_used: TUTOR_HOURLY_RATE,
          membership_id: membership.id,
          tradesafe_transaction_token: transactionID,
          created_at: now.toISOString(),
          updated_at: now.toISOString(),
        });

        // Update membership record with correct hour count
        await db
          .update(studentLessonMembership)
          .set({
            number_of_hours_booked:
              membership.number_of_hours_booked -
              membership.number_of_hours_completed +
              hoursBooked,
            number_of_hours_completed: 0,
            updated_at: now.toISOString(),
          })
          .where(eq(studentLessonMembership.id, membership.id));

        results.push({
          membershipId: membership.id,
          success: true,
          amount: totalStudentCharge,
          hours: hoursBooked,
          hourlyRate: studentHourlyRate,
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
