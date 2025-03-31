import { z } from "zod";

export const getTutorSchema = z.object({
  LessonEmail: z.string().email({ message: "Please type in a valid email" }),
  StudentName: z
    .string()
    .min(1, { message: "Please fill in a name" })
    .max(25, { message: "Must contain a maximum of 25 characters" }),
  School: z
    .string()
    .min(1, { message: "Please fill in the school the student attends" })
    .max(25, { message: "Must contain a maximum of 40 characters" }),
  Subject: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one subject",
  }),
  StartDate: z
    .date({
      required_error: "A start date is required.",
    })
    .refine((date) => date >= new Date(), {
      message: "The start date cannot be in the past.",
    }),
});
