import { getXataClient } from "@/src/xata";
const xata = getXataClient();

export const getUserByEmail = async (email: string) => {
  try {
    const user = await xata.db.nextauth_users
      .filter({
        email: email,
      })
      .getFirst();

    return user;
  } catch {
    return null;
  }
};

export const updateUserWelcome = async (id: string) => {
  try {
    const updatedUser = await xata.db.nextauth_users.update(id, {
      first_time: false,
    });

    return updatedUser;
  } catch {
    return null;
  }
};
