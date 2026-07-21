import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function Contact() {
  return (
    <section id="contato" className="section-padding" aria-labelledby="contact-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Contato
          </p>
          <h2
            id="contact-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Agende sua avaliação
          </h2>
          <p className="mt-4 text-foreground/70">
            Preencha o formulário abaixo ou fale diretamente com a nossa
            equipe pelo WhatsApp.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h3 className="font-heading text-lg font-semibold text-brand-deep">
                  {siteConfig.name}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-foreground/75">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      {siteConfig.address.street}, {siteConfig.address.number}
                      <br />
                      {siteConfig.address.neighborhood} —{" "}
                      {siteConfig.address.city}/{siteConfig.address.state}
                      <br />
                      CEP {siteConfig.address.zip}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {siteConfig.contact.phone}
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {siteConfig.contact.email}
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-brand-deep">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  Horário de Atendimento
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-foreground/70">
                  {siteConfig.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span>{h.day}</span>
                      <span className="font-medium">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={whatsappLink("Olá! Gostaria de agendar uma avaliação de fisioterapia.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Falar pelo WhatsApp
              </a>

              <div className="aspect-video w-full">
                <PlaceholderMedia
                  label="Mapa — localização da clínica"
                  icon="Map"
                  tone="mist"
                  className="h-full"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
