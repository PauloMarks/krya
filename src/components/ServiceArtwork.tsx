import gallery from "@/assets/krya-optical-gallery.webp";

/** Decorative architectural material, never a fabricated customer or product. */
export default function ServiceArtwork() {
  return <div className="service-artwork" aria-hidden="true">
    <img src={gallery} alt="" width={1920} height={1088} loading="lazy" />
    <div className="service-artwork-rule" />
    <span className="type-mono">KRYA / DESIGN + ENGINEERING</span>
  </div>;
}