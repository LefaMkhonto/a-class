import { z } from "zod";

const SpecialCaseSchema = z.union([
  z.literal(""),
  z.enum(["in-person", "one-on-one", "normal"]),
]);

export const ApproveStudentSchema = z.object({
  id: z.string().uuid("Invalid student ID"),
  special_case: SpecialCaseSchema.optional().default(""),
});

export const ApproveStudentsListSchema = z.array(ApproveStudentSchema);
