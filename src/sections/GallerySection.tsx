import { SectionHeading } from "../components/SectionHeading";
import { galleryImages } from "../data/content";

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10 lg:py-28"
    >
      <SectionHeading
        eyebrow="Freshly baked feed"
        title="A little peek inside the kitchen."
        description="Real bakes, real batches and plenty of chocolate in between."
        align="center"
      />
      <div className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-3">
        {galleryImages.map((image) => (
          <figure
            key={image.src}
            className="group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl bg-cream-100 sm:mb-4 sm:rounded-3xl"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              sizes="(min-width: 1024px) 33vw, 50vw"
              className="block h-auto w-full transition duration-700 ease-out group-hover:scale-[1.025]"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cocoa-900/5 transition duration-500 group-hover:bg-cocoa-900/5" />
          </figure>
        ))}
      </div>
    </section>
  );
}
