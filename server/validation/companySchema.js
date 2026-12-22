import { z } from  "zod";

export const companySchema = z.object({
    name: z.string().min(3),
    email: z.string().email(),
    phone: z.string(),
    industry: z.string(),
    address: z.string()
})