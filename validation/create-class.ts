import { z } from "zod";

const SpecialCaseSchema = z.union([
  z.literal(""),
  z.enum(["in-person", "one-on-one", "normal"]),
]);

export const CreateClassSchema = z
  .object({
    Grade: z
      .string({
        required_error: "Grade is required.",
      })
      .refine(
        (value) => {
          const number = Number(value);
          return !isNaN(number) && number > 0 && number < 13;
        },
        { message: "Grade must be a number between 1 and 12." },
      ),
    Subject: z
      .string({
        required_error: "Please select a subject.",
      })
      .min(1, { message: "Please select a subject." }),
    SpecialCase: SpecialCaseSchema.optional().default(""),
    PriceOverride: z
      .string()
      .optional()
      .refine(
        (value) => {
          if (!value) {
            return true;
          }
          const number = Number(value);
          return !isNaN(number) && number > 0;
        },
        { message: "Price override must be a positive number." },
      ),
    TutorHourlyRate: z
      .string()
      .optional()
      .refine(
        (value) => {
          if (!value) {
            return true;
          }
          const number = Number(value);
          return !isNaN(number) && number > 0;
        },
        { message: "Tutor hourly rate must be a positive number." },
      ),
  })
  .refine(
    (data) => {
      if (!data.SpecialCase) {
        return true;
      }
      if (!data.PriceOverride) {
        return false;
      }
      const number = Number(data.PriceOverride);
      return !isNaN(number) && number > 0;
    },
    {
      message: "Price override is required for special case classes.",
      path: ["PriceOverride"],
    },
  );
