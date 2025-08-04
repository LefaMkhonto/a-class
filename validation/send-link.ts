import { z } from "zod";

export const sendLinkSchema = z.object({
  Link: z
    .string()
    .min(1, { message: "Please paste in the link to the meeting" })
    .max(25, { message: "Must contain a maximum of 50 characters" }),
  Students: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one student",
  }),
});
