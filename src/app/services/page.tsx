import type { Metadata } from "next";
import Image from "next/image";
import { EstimateCTA } from "@/components/EstimateCTA";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Forestry mulching, brush clearing, excavation, drainage, field tile repair, steep slope and wet-area clearing in Northern Indiana.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-pine pt-28 pb-16 text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-display text-sm tracking-[0.3em] text-gold-soft">
            SERVICES
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl tracking-wide sm:text-6xl">
            Land that works again.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/80">
            From a backyard lot to a county drain, we match the machine and the
            method to the ground in front of us.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6">
        {services.map((service, index) => (
          <article
            key={service.slug}
            id={service.slug}
            className="grid items-center gap-8 lg:grid-cols-2"
          >
            <div
              className={`relative aspect-[4/3] overflow-hidden rounded-sm ${
                index % 2 === 1 ? "lg:order-2" : ""
              }`}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-display text-4xl tracking-wide text-pine">
                {service.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {service.details}
              </p>
            </div>
          </article>
        ))}
      </div>
      <EstimateCTA />
    </>
  );
}
