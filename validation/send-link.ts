import { z } from "zod";

export const sendLinkSchema = z.object({
  Link: z
    .string()
    .min(1, { message: "Please paste in the link to the meeting" })
    .url({ message: "Please enter a valid URL" }),
  Students: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one student",
  }),
});
