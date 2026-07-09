import { z } from "zod";

export const HelpingHandSchema = z.object({

  seniorName: z
    .string()
    .min(3, "Minimum 3 characters required"),

  seniorNumber: z
    .string()
    .regex(/^[0-9]{10}$/, "Enter valid 10 digit phone number"),

  question: z
    .string()
    .min(10, "Question should be at least 10 characters"),

  answer: z
    .string()
    .min(5, "Answer is required"),

  validAnswer: z
    .string()
    .min(5, "Valid Answer is required"),

  status: z.enum(["True","False","Partially Correct"])

});