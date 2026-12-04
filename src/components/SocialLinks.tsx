import { site } from "@/lib/site";

type SocialLinksProps = {
  compact?: boolean;
};

export function SocialLinks({ compact = false }: SocialLinksProps) {
  const links = [
    {
      href: site.facebook,
      label: "Facebook",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v8h4v-8h3.2l.8-4H13V9c0-.6.4-1 1-1Z" />
        </svg>
      ),
    },
    {
      href: site.instagram,
      label: "Instagram",
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm9.2 1.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 8.5A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 12 8.5Zm0 2A1.5 1.5 0 1 0 13.5 12 1.5 1.5 0 0 0 12 10.5Z" />
        </svg>
      ),
    },
  ];

  return (
    <div>
      <p
        className={`font-display tracking-[0.25em] text-gold-soft ${
          compact ? "text-sm" : "text-xs"
        }`}
      >
        SOCIAL
      </p>
      <div className={`mt-3 flex flex-wrap gap-2 ${compact ? "" : "sm:gap-3"}`}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-sm border border-cream/25 px-4 text-sm font-semibold text-cream transition hover:border-gold hover:bg-gold hover:text-pine"
          >
            {link.icon}
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
