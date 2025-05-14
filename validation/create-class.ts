import { z } from "zod";

export const CreateClassSchema = z.object({
  Grade: z
    .string({
      required_error: "Grade is required.",
    })
    .refine(
      (value) => {
        const number = Number(value);
        return !isNaN(number) && number > 0 && number < 13;
      },
      { message: "Grade must be a number between 1 and 12." }
    ),
  Subject: z
    .string({
      required_error: "Please select a subject.",
    })
    .min(1, { message: "Please select a subject." }),
});
