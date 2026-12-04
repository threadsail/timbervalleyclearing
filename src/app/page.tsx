import Image from "next/image";
import Link from "next/link";
import { EstimateCTA } from "@/components/EstimateCTA";
import { audiences, gallery, services, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[22rem] overflow-hidden bg-pine sm:min-h-[26rem] lg:min-h-[28rem]">
        <Image
          src="/images/excavator-operator.jpg"
          alt="Timber Valley operator running an excavator at sunset"
          fill
          priority
          className="object-cover object-[60%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pine via-pine/80 to-pine/25" />
        <div className="relative mx-auto flex min-h-[22rem] max-w-6xl flex-col justify-center px-4 pb-10 pt-24 sm:min-h-[26rem] sm:px-6 lg:min-h-[28rem] lg:pt-28">
          <p className="font-display text-xs tracking-[0.35em] text-gold-soft sm:text-sm">
            COMBAT VETERAN OWNED · NORTHERN INDIANA
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[0.95] tracking-wide text-cream sm:text-5xl lg:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg">
            Forestry mulching, excavation, and drainage for homeowners, farms,
            and communities around Northern Indiana.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-sm bg-gold px-6 text-sm font-semibold text-pine"
            >
              Request a free estimate
            </Link>
            <a
              href={site.phoneHref}
              className="inline-flex h-12 items-center justify-center rounded-sm border border-cream/35 px-6 text-sm font-semibold text-cream"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-pine/10 bg-cream-dark/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
          {audiences.map((item) => (
            <div key={item.title}>
              <h2 className="font-display text-2xl tracking-wide text-pine">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-display text-sm tracking-[0.3em] text-moss">
              WHAT WE DO
            </p>
            <h2 className="mt-3 max-w-xl font-display text-4xl tracking-wide text-pine sm:text-5xl">
              Forestry mulching, drainage, and excavation.
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-pine underline decoration-gold underline-offset-4"
          >
            View all services
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              className="overflow-hidden rounded-sm border border-pine/10 bg-white"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl tracking-wide text-pine">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {service.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-pine text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image
              src="/images/deere-333g.jpg"
              alt="John Deere 333G compact track loader branded Timber Valley Clearing"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="font-display text-sm tracking-[0.3em] text-gold-soft">
              THE METHOD
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-wide sm:text-5xl">
              We mulch it in place so the soil stays put.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream/80">
              Unwanted brush, stumps, field rows, and overgrowth get ground
              into organic mulch. That mulch acts as a weed barrier. The
              existing root base stays in place so the soil does not wash away.
              You get a cleaner view and land you can use — without a burn pile
              or a stripped lot.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-cream/85">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 bg-gold" />
                Low-impact forestry mulching with tracked machines
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 bg-gold" />
                Steep slopes, wet ground, and tight timber
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 bg-gold" />
                Drainage, field tile, and culvert work when clearing is not enough
              </li>
            </ul>
            <Link
              href="/about"
              className="mt-8 inline-flex text-sm font-semibold text-gold-soft underline underline-offset-4"
            >
              Meet the company
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-sm tracking-[0.3em] text-moss">
              RECENT WORK
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-pine">
              The right equipment makes all the difference.
            </h2>
          </div>
          <Link
            href="/gallery"
            className="hidden text-sm font-semibold text-pine underline decoration-gold underline-offset-4 sm:inline"
          >
            Full gallery
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.slice(0, 4).map((image) => (
            <div
              key={image.src}
              className="relative aspect-[3/4] overflow-hidden rounded-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
        <Link
          href="/gallery"
          className="mt-6 inline-flex text-sm font-semibold text-pine underline decoration-gold underline-offset-4 sm:hidden"
        >
          Full gallery
        </Link>
      </section>

      <EstimateCTA />
    </>
  );
}
