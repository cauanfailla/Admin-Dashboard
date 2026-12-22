import { z } from "zod";

export const employeeSchema = z.object({
    first_name: z.string().min(3),
    last_name: z.string().min(3),
    phone: z.string(),
    country: z.string(),
    position_id: z.coerce.number().int(),
    hire_date: z.iso.date(),
    status: z.enum(["Active", "Departed", "Inactive"]),
    email: z.string(),
    salary: z.string()
})

export const updateEmployeeSchema = employeeSchema.partial()