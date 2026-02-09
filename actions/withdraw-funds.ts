"use server";

import { db } from "@/src/db";
import { profiles } from "@/src/db/schema";
import { tokenAccountWithdraw } from "@/src/graphql/mutations/token-account-withdraw";
import { eq } from "drizzle-orm";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
export const withdrawFunds = async (id: string, balance: number | null) => {
  let TokenAccountWithdrawResults;
  try {
    TokenAccountWithdrawResults = await tokenAccountWithdraw({
      id: id,
      value: parseFloat(String(balance)),
    });
  } catch (error) {
    console.error("Error withdrawing funds:", error);
    return { error: true };
  }

  try {
    const profile = await db.query.profiles.findFirst({
      where: eq(profiles.tradesafe_token, id),
    });

    if (profile?.email) {
      await fetch(`${baseUrl}/api/emails/withdrawalConfirmed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: profile.email,
          tutorName: profile.name || "Tutor",
          amount: Number(balance || 0),
        }),
      });
    }
  } catch (error) {
    console.error("Error sending withdrawal confirmation email:", error);
  }

  return {
    success: true,
  };
};
