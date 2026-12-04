import type { Metadata } from "next";
import { EstimateCTA } from "@/components/EstimateCTA";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Job photos from Timber Valley Clearing — forestry mulching, excavation, culverts, and field tile work across Northern Indiana.",
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-pine pt-28 pb-16 text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-display text-sm tracking-[0.3em] text-gold-soft">
            OUR WORK
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-wide sm:text-6xl">
            Real machines. Real Indiana ground.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/80">
            Photos from recent clearing, drainage, and excavation jobs — the
            same work we bring to farms, homes, and public drains.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <GalleryGrid />
      </section>
      <EstimateCTA />
    </>
  );
}
