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

    // Get all approved tutors first
    const approvedTutors = await db.query.tutors.findMany({
      where: inArray(tutors.id, values),
    });

    // Extract profile IDs from approved tutors
    const profileIds = approvedTutors
      .map((tutor) => tutor.profile_id)
      .filter(Boolean) as string[];

    // Update applying to false and then update all tutor profiles
    await db
      .update(tutors)
      .set({
        applying: false,
      })
      .where(inArray(tutors.id, values))
      .returning();

    // Update all tutor profiles with tutor: true
    if (profileIds.length > 0) {
      await db
        .update(profiles)
        .set({
          tutor: true,
        })
        .where(inArray(profiles.id, profileIds))
        .returning();
    }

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
