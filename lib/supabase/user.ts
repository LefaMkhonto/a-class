import { createClient } from "@/lib/supabase/server";
import { db } from "@/src/db";
import { profiles } from "@/src/db/schema";
import { eq } from "drizzle-orm";

/**
 * Get the currently authenticated user from Supabase Auth
 */
export async function getAuthUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/**
 * Get the profile data for the currently authenticated user
 */
export async function getUserProfile() {
  const user = await getAuthUser();
  if (!user) return null;

  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.id, user.id),
  });

  return profile;
}

/**
 * Get profile by email
 */
export async function getProfileByEmail(email: string) {
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.email, email.toLowerCase()),
  });

  return profile;
}

/**
 * Update user welcome status (first_time flag)
 */
export async function updateUserWelcome(profileId: string) {
  await db
    .update(profiles)
    .set({
      first_time: false,
      updated_at: new Date().toISOString(),
    })
    .where(eq(profiles.id, profileId));
}
