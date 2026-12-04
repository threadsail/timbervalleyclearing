import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-pine px-4 pt-24 text-center text-cream">
      <p className="font-display tracking-[0.3em] text-gold-soft">404</p>
      <h1 className="mt-3 font-display text-5xl tracking-wide">
        That page is gone.
      </h1>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-sm bg-gold px-6 text-sm font-semibold text-pine"
      >
        Back home
      </Link>
    </section>
  );
}
