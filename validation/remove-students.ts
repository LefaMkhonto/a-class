import { z } from "zod";

export const removeStudentsSchema = z.object({
  Students: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one student",
  }),
});
