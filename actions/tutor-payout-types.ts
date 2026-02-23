// Shared types and constants for tutor payout functionality

const TUTOR_PAYOUT_PREFIX = "TUTOR_PAYOUT::";

export const TUTOR_PAYOUT_DESCRIPTION_PREFIX = TUTOR_PAYOUT_PREFIX;

export interface TutorPayoutPayload {
  classId: string;
  tutorId: string;
  amount: number;
  hoursConfirmed: number;
  tutorHourlyRate: number;
}
