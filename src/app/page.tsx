import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Differentiators } from "@/components/sections/differentiators";
import { Specialties } from "@/components/sections/specialties";
import { Treatments } from "@/components/sections/treatments";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Technologies } from "@/components/sections/technologies";
import { Team } from "@/components/sections/team";
import { Gallery } from "@/components/sections/gallery";
import { Testimonials } from "@/components/sections/testimonials";
import { Blog } from "@/components/sections/blog";
import { Faq } from "@/components/sections/faq";
import { Insurances } from "@/components/sections/insurances";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Differentiators />
      <Specialties />
      <Treatments />
      <HowItWorks />
      <Technologies />
      <Team />
      <Gallery />
      <Testimonials />
      <Blog />
      <Faq />
      <Insurances />
      <Contact />
    </>
  );
}
