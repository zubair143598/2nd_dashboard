import { z } from "zod";


export const AddStudentSchema = z.object({
studentName: z.string().min(1, "Student Name is required"),
referenceNumber: z.string().min(1, "Reference Number is required"),
code: z.string().min(1, "Code is required"),
issueDate: z.string().min(1, "Issue Date is required"),
centerName: z.string().min(1, "Center Name is required"),
email: z.string().email("Invalid Email Address"),
});