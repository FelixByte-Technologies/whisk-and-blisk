import { galleryImages } from "../data/content";

export function GallerySection() {
  return (
    <section className="bakery-gallery" id="gallery" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading">Past <em>bakes.</em></h2>
      <div className="gallery-photos">
        {galleryImages.map(({ src, alt }) => (
          <figure key={src} className="gallery-photo">
            <img src={src} alt={alt} loading="lazy" />
            <figcaption>{alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
