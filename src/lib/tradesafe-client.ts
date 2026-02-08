import { GraphQLClient } from "graphql-request";
import { getTradeSafeAccessToken } from "./tradesafe-token"; // you handle auth here

export async function getTradeSafeClient() {
  const token = await getTradeSafeAccessToken();
  const apiUrl =
    process.env.TRADESAFE_API_URL ||
    "https://api-developer.tradesafe.dev/graphql";

  return new GraphQLClient(apiUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}
