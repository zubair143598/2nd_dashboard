import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  instituteName: z.string().min(2, "Institute name is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
