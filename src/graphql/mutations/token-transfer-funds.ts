import { gql } from "graphql-request";
import { getTradeSafeClient } from "@/src/lib/tradesafe-client";

const mutation = gql`
  mutation TokenTransferFunds {
    tokenTransferFunds(
      sourceId: null
      destinationId: null
      value: null
      reason: null
    )
  }
`;

export async function tokenTransferFunds(input: {
  sourceId: string | null | undefined;
  destinationId: string | null | undefined;
  value: number | null | undefined;
  reason: string | null | undefined;
}) {
  const client = await getTradeSafeClient();
  const variables = {
    sourceId: input.sourceId,
    destinationId: input.destinationId,
    value: input.value,
    reason: input.reason,
  };

  const data = await client.request(mutation, variables);
  return data;
}
