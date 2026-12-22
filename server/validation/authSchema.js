import { z } from "zod";

const isDev = process.env.NODE_ENV === "development";

export const registerSchema = z.object({
    name: z.string().min(5),
    email: z.string().email(),
    password: isDev ? z.string().min(1)
    : z.string()
        .min(8, "Must be at least 8 characters")
        .regex(/[A-Z]/, "Must contain uppercase")
        .regex(/[a-z]/, "Must contain lowercase")
        .regex(/[0-9]/, "Must contain number")
        .regex(/[^A-Za-z0-9]/, "Must contain symbol"),
})

export const loginSchema = z.object({
    email: z.string().email(),
    password: isDev ? z.string().min(1)
    : z.string().min(3, "Must be at least 8 characters")
})

export const updateAuthSchema = registerSchema.partial()