"use server";

import { db } from "@/src/db";
import { profiles, tutors } from "@/src/db/schema";
import { inArray } from "drizzle-orm";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export const approveTutor = async (values: any) => {
  try {
    // Ensure values is an array
    if (!Array.isArray(values)) {
      throw new Error("Invalid tutor_ids provided");
    }

    // Update applying to false for all tutors in the array
    await db
      .update(tutors)
      .set({
        applying: false,
      })
      .where(inArray(tutors.id, values))
      .returning();

    await db
      .update(profiles)
      .set({
        tutor: true,
      })
      .where(inArray(profiles.id, values))
      .returning();

    const approvedTutors = await db.query.tutors.findMany({
      where: inArray(tutors.id, values),
    });

    const profileIds = approvedTutors
      .map((tutor) => tutor.profile_id)
      .filter(Boolean) as string[];

    if (profileIds.length > 0) {
      const tutorProfiles = await db.query.profiles.findMany({
        where: inArray(profiles.id, profileIds),
      });

      await Promise.all(
        tutorProfiles.map(async (profile) => {
          if (!profile.email) return null;
          try {
            await fetch(`${baseUrl}/api/emails/tutorApproved`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: profile.email,
                tutorName: profile.name || "Tutor",
              }),
            });
          } catch (error) {
            console.error("Error sending tutor approved email:", error);
          }
          return null;
        }),
      );
    }

    return { success: true };
  } catch (err) {
    console.error("Error approving tutors:", err);
    return { success: false, error: err };
  }
};
