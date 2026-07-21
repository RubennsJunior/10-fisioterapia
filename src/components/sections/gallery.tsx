import { Reveal } from "@/components/motion/reveal";
import { PlaceholderMedia } from "@/components/placeholder-media";
import { galleryItems } from "@/lib/data/gallery";

export function Gallery() {
  return (
    <section className="section-padding" aria-labelledby="gallery-heading">
      <div className="container-site">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent">
            Galeria
          </p>
          <h2
            id="gallery-heading"
            className="text-balance font-heading text-3xl font-bold text-brand-deep sm:text-4xl"
          >
            Conheça o nosso espaço
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {galleryItems.map((item, index) => (
            <Reveal key={item.category} delay={(index % 3) * 0.05}>
              <div className="aspect-square w-full">
                <PlaceholderMedia
                  label={item.category}
                  icon={item.icon}
                  tone={index % 3 === 0 ? "deep" : index % 3 === 1 ? "aqua" : "mist"}
                  className="h-full"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
