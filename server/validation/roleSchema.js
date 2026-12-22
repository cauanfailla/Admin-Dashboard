import { z } from "zod";

export const positionSchema = z.object({
    name: z.string().min(3),
    department_id: z.coerce.number().int()
})

export const departmentSchema = z.object({
    name: z.string().min(3)
})