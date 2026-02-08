import { z } from "zod";

export const RequestLessonSchema = z.object({
  Subject: z
    .string({
      required_error: "Please select a subject.",
    })
    .min(1, { message: "Please select a subject." }),
  Student: z
    .string({
      required_error: "Please select a student.",
    })
    .min(1, { message: "Please select a student." }),
});
