import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de Privacidade da ${siteConfig.name}.`,
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="container-site section-padding max-w-3xl">
      <h1 className="font-heading text-3xl font-bold text-brand-deep sm:text-4xl">
        Política de Privacidade
      </h1>
      <p className="mt-2 text-sm text-foreground/50">
        Última atualização: [DATA DE ATUALIZAÇÃO]
      </p>

      <div className="mt-8 space-y-6 text-foreground/80">
        <p>
          Este documento é um placeholder institucional. A {siteConfig.name}{" "}
          deverá substituir este conteúdo por uma Política de Privacidade
          revisada por um profissional jurídico, em conformidade com a Lei
          Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
        </p>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            1. Dados Coletados
          </h2>
          <p className="mt-2">
            [DESCREVER QUAIS DADOS PESSOAIS SÃO COLETADOS: NOME, TELEFONE,
            E-MAIL, HISTÓRICO CLÍNICO, ETC.]
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            2. Finalidade do Tratamento
          </h2>
          <p className="mt-2">
            [DESCREVER A FINALIDADE DO USO DOS DADOS COLETADOS.]
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            3. Compartilhamento de Dados
          </h2>
          <p className="mt-2">
            [DESCREVER SE E COM QUEM OS DADOS SÃO COMPARTILHADOS.]
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            4. Direitos do Titular
          </h2>
          <p className="mt-2">
            [DESCREVER OS DIREITOS DO TITULAR DOS DADOS, CONFORME A LGPD.]
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-brand-deep">
            5. Contato do Encarregado de Dados (DPO)
          </h2>
          <p className="mt-2">[E-MAIL DO ENCARREGADO DE DADOS]</p>
        </section>
      </div>
    </article>
  );
}
