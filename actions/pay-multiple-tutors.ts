"use server";

import { db } from "@/src/db";
import { eq } from "drizzle-orm";
import {
  classes,
  paymentsMade,
  tutors,
  profiles,
  subjects,
} from "@/src/db/schema";
import { tokenTransferFunds } from "@/src/graphql/mutations/token-transfer-funds";

interface PaymentDetail {
  classID: string;
  tutorName: string;
  subject: string;
  grade: number;
  completedLessons: number;
  amount: number;
  tutorId: string;
}

export const payManyTutors = async (classIds: string[]) => {
  try {
    if (!Array.isArray(classIds) || classIds.length === 0) {
      return { error: "Invalid class IDs provided" };
    }

    const paymentDetails: PaymentDetail[] = [];
    const errors: string[] = [];

    // First, gather all payment details and validate
    for (const classID of classIds) {
      const classInfo = await db.query.classes.findFirst({
        where: eq(classes.id, classID),
      });

      if (!classInfo) {
        errors.push(`Class ${classID} not found`);
        continue;
      }

      if (!classInfo.completed_lessons || classInfo.completed_lessons === 0) {
        errors.push(`Class ${classID} has no completed lessons`);
        continue;
      }

      // Get tutor information
      const tutorInfo = await db.query.tutors.findFirst({
        where: eq(tutors.id, classInfo.tutor_id),
      });

      if (!tutorInfo) {
        errors.push(`Tutor not found for class ${classID}`);
        continue;
      }

      // Get tutor profile for name and tradesafe token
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

      // Get subject label
      const subjectInfo = classInfo.subject
        ? await db.query.subjects.findFirst({
            where: eq(subjects.id, classInfo.subject),
          })
        : null;

      const amount = classInfo.completed_lessons * 150;

      paymentDetails.push({
        classID,
        tutorName: tutorProfile.name || "Unknown Tutor",
        subject: subjectInfo?.label || classInfo.subject || "Unknown Subject",
        grade: classInfo.grade || 0,
        completedLessons: classInfo.completed_lessons,
        amount,
        tutorId: classInfo.tutor_id,
      });
    }

    if (paymentDetails.length === 0) {
      return {
        error:
          errors.length > 0
            ? `No valid payments to process. Errors: ${errors.join(", ")}`
            : "No valid payments to process",
      };
    }

    // Process all payments
    const results = await Promise.all(
      paymentDetails.map(async (detail) => {
        try {
          const classInfo = await db.query.classes.findFirst({
            where: eq(classes.id, detail.classID),
          });

          const tutorInfo = await db.query.tutors.findFirst({
            where: eq(tutors.id, detail.tutorId),
          });

          const tutorProfile = await db.query.profiles.findFirst({
            where: eq(profiles.id, tutorInfo!.profile_id),
          });

          // Transfer funds via TradeSafe
          try {
            const transferResult = await tokenTransferFunds({
              sourceId: process.env.TRADESAFE_AGENT_TOKEN! || null,
              destinationId: tutorProfile!.tradesafe_token,
              value: detail.amount,
              reason: `Payment for ${detail.completedLessons} completed lessons - ${detail.subject} Grade ${detail.grade}`,
            });

            if (!transferResult) {
              return {
                ...detail,
                success: false,
                error: "TradeSafe transfer failed",
              };
            }
          } catch (transferError: any) {
            console.error("TradeSafe transfer error:", transferError);
            return {
              ...detail,
              success: false,
              error: `Transfer failed: ${transferError.message}`,
            };
          }

          const now = new Date();

          // Create payment record
          await db.insert(paymentsMade).values({
            amount: detail.amount,
            completed_lessons: detail.completedLessons,
            subject: detail.subject,
            grade: detail.grade,
            tutor_id: detail.tutorId,
            created_at: now.toISOString(),
            updated_at: now.toISOString(),
          });

          // Reset completed lessons
          await db
            .update(classes)
            .set({
              completed_lessons: 0,
              updated_at: now.toISOString(),
            })
            .where(eq(classes.id, detail.classID));

          // Update tutor payment tracking
          await db
            .update(tutors)
            .set({
              last_paid_amount: detail.amount,
              last_paid_date: now.toISOString(),
              updated_at: now.toISOString(),
            })
            .where(eq(tutors.id, detail.tutorId));

          return { ...detail, success: true };
        } catch (error: any) {
          console.error(
            `Error processing payment for class ${detail.classID}:`,
            error,
          );
          return {
            ...detail,
            success: false,
            error: error.message,
          };
        }
      }),
    );

    const successful = results.filter((r) => r.success);
    const failed = results.filter((r) => !r.success);

    return {
      success: true,
      paymentDetails: successful,
      failed: failed.length > 0 ? failed : undefined,
      message: `Successfully paid ${successful.length} tutor(s)${failed.length > 0 ? `, ${failed.length} failed` : ""}`,
    };
  } catch (err: any) {
    console.error("Error paying tutors:", err);
    return { error: err.message || "An error occurred" };
  }
};

// Helper function to get payment preview without processing
export const getPaymentPreview = async (classIds: string[]) => {
  try {
    const paymentDetails: PaymentDetail[] = [];

    for (const classID of classIds) {
      const classInfo = await db.query.classes.findFirst({
        where: eq(classes.id, classID),
      });

      if (!classInfo || !classInfo.completed_lessons) continue;

      const tutorInfo = await db.query.tutors.findFirst({
        where: eq(tutors.id, classInfo.tutor_id),
      });

      if (!tutorInfo) continue;

      const tutorProfile = await db.query.profiles.findFirst({
        where: eq(profiles.id, tutorInfo.profile_id),
      });

      // Get subject label
      const subjectInfo = classInfo.subject
        ? await db.query.subjects.findFirst({
            where: eq(subjects.id, classInfo.subject),
          })
        : null;

      const amount = classInfo.completed_lessons * 150;

      paymentDetails.push({
        classID,
        tutorName: tutorProfile?.name || "Unknown Tutor",
        subject: subjectInfo?.label || classInfo.subject || "Unknown Subject",
        grade: classInfo.grade || 0,
        completedLessons: classInfo.completed_lessons,
        amount,
        tutorId: classInfo.tutor_id,
      });
    }

    return { success: true, paymentDetails };
  } catch (error: any) {
    return { error: error.message };
  }
};
