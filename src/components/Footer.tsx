import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="bg-pine text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo inverted />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/75">
            Combat veteran owned land clearing for homeowners, farms, and
            communities across Northern Indiana.
          </p>
          <div className="relative mt-6 h-28 w-28 overflow-hidden rounded-sm bg-white">
            <Image
              src="/images/logo.jpg"
              alt="Timber Valley Clearing logo"
              fill
              className="object-contain p-2"
              sizes="112px"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-sm tracking-[0.25em] text-gold-soft">
            MENU
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/80 hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm tracking-[0.25em] text-gold-soft">
            CONTACT
          </h2>
          <address className="mt-4 not-italic">
            <ul className="space-y-2 text-sm leading-6 text-cream/80">
              <li>
                <a href={site.phoneHref} className="hover:text-cream">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-cream">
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
          <div className="mt-6">
            <SocialLinks compact />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
