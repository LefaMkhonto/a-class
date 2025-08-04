// validation/pay-lessons.ts
import { authConfig } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { z } from "zod";

export const generatePaymentSchema = (classIds: string[]) => {
  const shape = classIds.reduce(
    (acc, id) => {
      acc[id] = z
        .string()
        .min(1, { message: "Type in a value" })
        .refine((price: string) => !isNaN(parseFloat(price)), {
          message: "A number is required",
        })
        .refine((price: string) => parseFloat(price) > -1, {
          message: "Value must be a 0 or greater",
        });
      return acc;
    },
    {} as Record<string, z.ZodTypeAny>
  );

  return z.object(shape);
};
