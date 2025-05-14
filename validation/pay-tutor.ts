import { z } from "zod";

export const PayTutorSchema = z.object({
  Amount: z
    .string({
      required_error: "Please select a degree.",
    })
    .min(1, { message: "Please select a degree." }),
});
