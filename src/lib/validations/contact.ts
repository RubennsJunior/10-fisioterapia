import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo.")
    .max(100, "Nome muito longo."),
  phone: z
    .string()
    .trim()
    .min(8, "Informe um telefone válido.")
    .max(20, "Telefone inválido."),
  whatsapp: z
    .string()
    .trim()
    .min(8, "Informe um WhatsApp válido.")
    .max(20, "WhatsApp inválido."),
  email: z.string().trim().email("Informe um e-mail válido."),
  specialty: z.string().min(1, "Selecione uma especialidade de interesse."),
  message: z
    .string()
    .trim()
    .min(10, "Conte um pouco mais sobre o que você precisa.")
    .max(1000, "Mensagem muito longa."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
