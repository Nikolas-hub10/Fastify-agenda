import { z } from "zod";

export const createContactSchema = z.object({
  name: z.string().min(2, "Nome deve ter no mínimo 2 caracteres."),
  email: z.string().email("E-mail inválido."),
  phone: z
    .string()
    .min(10, "Telefone deve ter no mínimo 10 dígitos.")
    .regex(/^\d+$/, "Telefone deve conter apenas números."),
});

export const updateContactSchema = z
  .object({
    name: z.string().min(2, "Nome deve ter no mínimo 2 caracteres.").optional(),
    email: z.string().email("E-mail inválido.").optional(),
    phone: z
      .string()
      .min(10, "Telefone deve ter no mínimo 10 dígitos.")
      .regex(/^\d+$/, "Telefone deve conter apenas números.")
      .optional(),
  })
  .refine((data) => Object.values(data).some(Boolean), {
    message: "Informe ao menos um campo para atualizar.",
  });
