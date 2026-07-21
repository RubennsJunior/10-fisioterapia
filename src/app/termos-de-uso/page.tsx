import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: `Termos de Uso do site da ${siteConfig.name}.`,
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermsOfUsePage() {
  return (
    <article className="container-site section-padding max-w-3xl">
      <h1 className="font-heading text-3xl font-bold text-brand-deep sm:text-4xl">
        Termos de Uso
      </h1>
      <p className="mt-2 text-sm text-foreground/50">
        Última atualização: [DATA DE ATUALIZAÇÃO]
      </p>

      <div className="mt-8 space-y-6 text-foreground/80">
        <p>
          Este documento é um placeholder institucional. A {siteConfig.name}{" "}
          deverá substituir este conteúdo por Termos de Uso revisados por um
          profissional jurídico antes da publicação em produção.
        </p>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            1. Aceitação dos Termos
          </h2>
          <p className="mt-2">
            Ao acessar este site, o usuário concorda com os termos e condições
            descritos neste documento.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            2. Uso do Site
          </h2>
          <p className="mt-2">
            [DESCREVER REGRAS DE USO DO SITE E RESPONSABILIDADES DO USUÁRIO.]
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            3. Agendamentos e Formulários
          </h2>
          <p className="mt-2">
            As informações enviadas através do formulário de contato ou
            WhatsApp são utilizadas exclusivamente para fins de agendamento e
            atendimento, conforme nossa Política de Privacidade.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            4. Propriedade Intelectual
          </h2>
          <p className="mt-2">
            Todo o conteúdo deste site, incluindo textos, imagens e marca, é
            de propriedade da {siteConfig.name} ou de terceiros licenciados,
            sendo proibida sua reprodução sem autorização prévia.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            5. Contato
          </h2>
          <p className="mt-2">{siteConfig.contact.email}</p>
        </section>
      </div>
    </article>
  );
}
