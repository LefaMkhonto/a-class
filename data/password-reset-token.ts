import { getXataClient } from "@/src/xata";
const xata = getXataClient();

export const getPasswordResetTokenByEmail = async (email: string) => {
  try {
    const verificationToken = await xata.db.passwordResetToken
      .filter({
        email: email,
      })
      .getFirst();

    return verificationToken;
  } catch {
    return null;
  }
};
export const getPasswordResetTokenByToken = async (token: string) => {
  try {
    const verificationToken = await xata.db.passwordResetToken
      .filter({
        token: token,
      })
      .getFirst();

    return verificationToken;
  } catch {
    return null;
  }
};
