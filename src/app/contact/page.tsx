import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a land clearing estimate from Timber Valley Clearing. Call (260) 610-3538 or send job details from Bourbon, Indiana.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-pine pt-28 pb-16 text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-display text-sm tracking-[0.3em] text-gold-soft">
            CONTACT
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-wide sm:text-6xl">
            Get an estimate.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/80">
            Call is fastest. If you would rather write, send the town, acreage,
            and what you want cleared.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 pb-28 sm:px-6 lg:grid-cols-2">
        <aside className="rounded-sm bg-pine p-8 pb-24 text-cream lg:pb-8">
          <h2 className="font-display text-3xl tracking-wide">Talk to us</h2>
          <address className="mt-6 not-italic">
            <ul className="space-y-2 text-base leading-7 text-cream">
              <li>
                <a className="hover:text-gold-soft" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  className="hover:text-gold-soft"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </li>
              <li>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </li>
            </ul>
          </address>
          <div className="mt-8 border-t border-white/10 pt-8">
            <SocialLinks />
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
