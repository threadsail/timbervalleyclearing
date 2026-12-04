import type { Metadata } from "next";
import Image from "next/image";
import { EstimateCTA } from "@/components/EstimateCTA";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Timber Valley Clearing is a combat veteran owned land clearing company based in Bourbon, Indiana.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-pine pt-28 pb-16 text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-display text-sm tracking-[0.3em] text-gold-soft">
            ABOUT
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl tracking-wide sm:text-6xl">
            Veteran owned. Built for this ground.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <Image
            src="/images/wet-area.jpg"
            alt="Timber Valley operator standing with a John Deere 333G after wet-area clearing"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <div>
          <p className="text-base leading-relaxed text-muted">
            {site.name} is a combat veteran owned and operated land clearing
            company based in Bourbon, Indiana. We turn unwanted and unsightly
            land into usable space for homeowners, farms, municipalities, and
            government organizations.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            If you have brush, stumps, field rows, irrigation lanes, or
            overgrowth taking the view — or water that will not leave a field —
            we will walk the job and give you a straight answer.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {site.serviceArea}
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-sm bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-widest text-moss">
                Established
              </dt>
              <dd className="mt-1 font-display text-2xl text-pine">2021</dd>
            </div>
            <div className="rounded-sm bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-widest text-moss">
                Based in
              </dt>
              <dd className="mt-1 font-display text-2xl text-pine">
                Bourbon, IN
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-cream-dark/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-4xl tracking-wide text-pine">
            How we work
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Walk the ground",
                text: "Call or write with the location and what you want opened up. We look at access, wet spots, timber size, and what should stay.",
              },
              {
                step: "02",
                title: "Match the machine",
                text: "Mulcher, excavator, or both. Steep slope and wet-area jobs get tracked equipment and a plan that does not tear the place apart.",
              },
              {
                step: "03",
                title: "Leave it usable",
                text: "Brush becomes mulch. Drains flow. You get land you can mow, farm, or drive — not a mess to clean up after we leave.",
              },
            ].map((item) => (
              <li key={item.step} className="rounded-sm bg-white p-6">
                <p className="font-display text-sm tracking-[0.3em] text-gold">
                  {item.step}
                </p>
                <h3 className="mt-3 font-display text-2xl text-pine">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <EstimateCTA />
    </>
  );
}
