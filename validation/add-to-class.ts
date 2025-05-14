import { z } from "zod";

export const AddToClassSchema = z.object({
  Class: z
    .string({
      required_error: "Please select a degree.",
    })
    .min(1, { message: "Please select a degree." }),
});
