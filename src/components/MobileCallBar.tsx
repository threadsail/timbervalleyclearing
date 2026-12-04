import Link from "next/link";
import { site } from "@/lib/site";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-pine/95 p-3 backdrop-blur-md lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={site.phoneHref}
          className="flex h-12 items-center justify-center rounded-sm bg-gold text-sm font-semibold text-pine"
        >
          Call Now
        </a>
        <Link
          href="/contact"
          className="flex h-12 items-center justify-center rounded-sm border border-cream/30 text-sm font-semibold text-cream"
        >
          Get Estimate
        </Link>
      </div>
    </div>
  );
}
