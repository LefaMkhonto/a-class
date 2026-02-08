import { db } from "@/src/db";
import { profiles } from "@/src/db/schema";
import { eq } from "drizzle-orm";

export const getUserByEmail = async (email: string) => {
  try {
    const user = await db.query.profiles.findFirst({
      where: eq(profiles.email, email),
    });

    return user || null;
  } catch {
    return null;
  }
};

export const updateUserWelcome = async (id: string) => {
  try {
    const updatedUser = await db
      .update(profiles)
      .set({
        first_time: false,
      })
      .where(eq(profiles.id, id))
      .returning();

    return updatedUser[0] || null;
  } catch {
    return null;
  }
};
