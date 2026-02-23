import { gql } from "graphql-request";
import { getTradeSafeClient } from "@/src/lib/tradesafe-client";

const mutation = gql`
  mutation transactionCreate(
    $title: String!
    $description: String!
    $value: Float
    $buyerToken: String
    $agentToken: String
    $agentFee: Float
    $parties: [TransactionPartyCreateInput!]!
    $allocations: [TransactionAllocationCreateInput!]!
  ) {
    transactionCreate(
      input: {
        title: $title
        description: $description
        industry: GENERAL_GOODS_SERVICES
        currency: ZAR
        feeAllocation: AGENT
        allocations: { create: $allocations }
        parties: { create: $parties }
      }
    ) {
      id
      createdAt
    }
  }
`;

export interface TutorBatchPartyInput {
  token: string;
  role: "BUYER" | "SELLER" | "AGENT";
  fee?: number | null;
  feeType?: "FLAT" | "PERCENT" | null;
  feeAllocation?: "SELLER" | "BUYER" | null;
}

export interface TutorBatchAllocationInput {
  title: string;
  description: string;
  value: number;
  daysToDeliver: number;
  daysToInspect: number;
}

export async function createTutorBatchTransaction(input: {
  title: string;
  description: string;
  value: number | undefined | null;
  buyerToken: string | null | undefined;
  agentToken: string;
  agentFee: number;
  parties: TutorBatchPartyInput[];
  allocations: TutorBatchAllocationInput[];
}) {
  const client = await getTradeSafeClient();
  const variables = {
    title: input.title,
    description: input.description,
    value: input.value,
    buyerToken: input.buyerToken,
    agentToken: input.agentToken,
    agentFee: input.agentFee,
    parties: input.parties,
    allocations: input.allocations,
  };

  const data = await client.request(mutation, variables);
  return data;
}
