

 
import { z } from 'zod';

export const registerSchema = z.strictObject({
    name: z.string().min(3).max(100),

    email: z.string().email(),

    password: z.string().min(6).max(100),

    confirmpassword: z.string().min(6).max(100),

    age: z.coerce.number().min(1).max(120),

    phone: z.string().optional(),
}).refine(
    (data) => data.password === data.confirmpassword,
    {
        message: 'Passwords do not match',
        path: ['confirmpassword'],
    }
);
