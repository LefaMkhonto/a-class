import { z } from "zod";

export const confirmLessonSchema = z.object({
  Students: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one student",
  }),
  hoursCompleted: z.number().min(0.5, "Hours must be at least 0.5").default(1),
});
