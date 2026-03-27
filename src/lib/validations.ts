import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Ingresa un email válido"),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const customerSchema = z.object({
  name: z.string().min(2, "El nombre es obligatorio"),
  email: z.email("Ingresa un email válido"),
  phone: z.string().optional(),
  company: z.string().optional(),
});

export type CustomerSchema = z.infer<typeof customerSchema>;