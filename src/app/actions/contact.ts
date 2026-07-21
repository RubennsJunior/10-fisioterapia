"use server";

import { contactFormSchema, type ContactFormValues } from "@/lib/validations/contact";

export type ContactActionState = {
  success: boolean;
  message: string;
};

/**
 * Placeholder de envio de formulário.
 * Antes de ir para produção, integre com um provedor de e-mail (ex: Resend, SendGrid)
 * ou com o CRM da clínica. Ver CONTENT_PENDING.md.
 */
export async function submitContactForm(
  values: ContactFormValues,
): Promise<ContactActionState> {
  const parsed = contactFormSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Verifique os campos preenchidos e tente novamente.",
    };
  }

  // TODO: integrar com serviço de e-mail/CRM real (necessita credenciais externas).
  console.log("[contato] Nova solicitação de avaliação recebida:", parsed.data);

  return {
    success: true,
    message:
      "Recebemos sua solicitação! Nossa equipe entrará em contato em breve.",
  };
}
