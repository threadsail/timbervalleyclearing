"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { gallery } from "@/lib/site";

type Props = {
  images?: typeof gallery;
};

export function GalleryGrid({ images = gallery }: Props) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((value) =>
          value === null ? value : (value + 1) % images.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((value) =>
          value === null ? value : (value - 1 + images.length) % images.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, images.length]);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setActive(index)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-sm bg-forest text-left"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine/80 to-transparent p-4 text-sm font-medium text-cream">
                {image.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-pine/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={images[active].alt}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-black sm:aspect-[4/3]">
              <Image
                src={images[active].src}
                alt={images[active].alt}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
            <p className="mt-3 text-center text-cream">
              {images[active].caption}
            </p>
            <button
              type="button"
              className="absolute -top-2 right-0 rounded-sm bg-gold px-3 py-1 text-sm font-semibold text-pine"
              onClick={() => setActive(null)}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
