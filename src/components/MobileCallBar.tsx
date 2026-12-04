import { site } from "@/lib/site";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-pine/95 p-3 backdrop-blur-md lg:hidden">
      <a
        href={site.phoneHref}
        className="mx-auto flex h-12 max-w-lg items-center justify-center rounded-sm bg-gold text-sm font-semibold text-pine"
      >
        Call Now
      </a>
    </div>
  );
}
