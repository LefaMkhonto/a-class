import { z } from "zod";
const MAX_FILE_SIZE = 5000000;
const ACCEPTED_FILE_TYPE = "application/pdf";

export const becomeTutorSchema = z.object({
  Degree: z
    .string({
      required_error: "Please select a degree.",
    })
    .min(1, { message: "Please select a degree." }),
  Subject: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one subject.",
  }),
  Varsity: z
    .string({
      required_error: "Please select a varsity.",
    })
    .min(1, { message: "Please select a varsity." }),
  MatricResults: z
    .any()
    .refine((files) => files?.length == 1, "A PDF file is required.")
    .refine(
      (files) => files?.[0]?.size <= MAX_FILE_SIZE,
      `Max file size is 5MB.`
    )
    .refine(
      (files) => files?.[0]?.type === ACCEPTED_FILE_TYPE,
      "Only PDF files are accepted."
    ),
  StateOfStudy: z.enum(["undergrad", "honours", "masters", "doctrate"], {
    required_error: "You need to select your level of study.",
  }),
});
