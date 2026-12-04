import { site } from "@/lib/site";

export function EstimateCTA() {
  return (
    <section className="bg-forest">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center">
        <div>
          <p className="font-display text-sm tracking-[0.3em] text-gold-soft">
            CALL US
          </p>
          <h2 className="mt-3 max-w-xl font-display text-4xl tracking-wide text-cream sm:text-5xl">
            Need something cleared? Give us a call.
          </h2>
        </div>
        <a
          href={site.phoneHref}
          className="inline-flex h-12 items-center justify-center rounded-sm bg-gold px-6 text-sm font-semibold text-pine"
        >
          Call {site.phone}
        </a>
      </div>
    </section>
  );
}
