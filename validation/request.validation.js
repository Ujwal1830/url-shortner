import { z } from "zod";

export const signupPostRequestBodySchema = z.object({
    firstname: z.string(),
    lastname: z.string().optional(),
    email: z.string().email(),
    password: z.string().min(4)
});

export const loginPostRequestBodySchema = z.object({
    email: z.string().email(),
    password: z.string().min(4)
});

export const shortenPostRequestBodySchema = z.object({
    longUrl: z.string().url(),
    shortUrl: z.string().optional()
});