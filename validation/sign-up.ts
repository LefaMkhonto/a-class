import { z } from "zod";

export const signupSchema = z.object({
  Email: z.string().email({ message: "Please type in a valid email" }),
  Password: z.string().min(8, { message: "Must be a minimum of 8 characters" }),
  Number: z
    .string()
    .refine((num) => num.length === 10, {
      message: "Your phone number must be 10 digits long",
    })
    .refine((num) => !isNaN(parseFloat(num)), {
      message: "A number is required",
    }),
  Name: z
    .string()
    .min(1, { message: "Please fill in a name" })
    .max(25, { message: "Must contain a maximum of 25 characters" }),
  Surname: z
    .string()
    .min(1, { message: "Please fill in a surname" })
    .max(25, { message: "Must contain a maximum of 25 characters" }),
  TermsOfUse: z.literal(true, { message: "You must accept the Terms of Use" }),
});
