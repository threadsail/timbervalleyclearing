import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  inverted?: boolean;
};

export function Logo({ inverted = false }: LogoProps) {
  return (
    <Link href="/" className="group flex items-center gap-1 sm:gap-1.5">
      <span className="relative h-12 w-[6rem] shrink-0 sm:h-14 sm:w-[7rem]">
        <Image
          src="/images/skid-loader-logo.png"
          alt=""
          fill
          className="object-contain object-left"
          sizes="144px"
          priority
        />
      </span>
      <span className="flex flex-col">
        <span
          className={`font-display text-lg leading-none tracking-[0.18em] ${
            inverted ? "text-cream" : "text-pine"
          }`}
        >
          TIMBER VALLEY
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.42em] ${
            inverted ? "text-gold-soft" : "text-moss"
          }`}
        >
          Clearing
        </span>
      </span>
    </Link>
  );
}
