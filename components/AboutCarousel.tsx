"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const photos = [
  {
    src: "/placeholder-gabriel-1.jpg",
    alt: "Gabriel Luis — retrato profissional",
  },
  {
    src: "/placeholder-gabriel-2.jpg",
    alt: "Gabriel Luis em operação tática com colete e óculos",
  },
  {
    src: "/placeholder-gabriel-3.jpg",
    alt: "Gabriel Luis em segurança de evento com colete e rádio",
  },
];

export function AboutCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const interval = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);

    return () => window.clearInterval(interval);
  }, [emblaApi]);

  return (
    <section id="profissional" className="border-t border-zinc-800/80 bg-zinc-950 py-12 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:gap-12 sm:px-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-500 sm:text-sm">
            O Profissional
          </p>
          <h2 className="font-display text-3xl font-normal uppercase tracking-wide text-zinc-50 sm:text-4xl">
            Presença que impõe respeito
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
            Gabriel Luis atua com postura firme e experiência em contenção
            ostensiva, priorizando a integridade do local e das pessoas. Na linha
            de frente de eventos, festas e vigia, entrega segurança com
            disciplina, atenção e autoridade.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
            <div className="flex">
              {photos.map((photo) => (
                <div key={photo.src} className="min-w-0 flex-[0_0_100%] px-0.5">
                  <div className="relative mx-auto aspect-[3/4] max-h-[26rem] overflow-hidden rounded-2xl border border-zinc-800 bg-slate-900 shadow-xl shadow-black/40 sm:max-h-none">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex gap-2">
              {photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  aria-label={`Ir para foto ${index + 1}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    index === selectedIndex
                      ? "bg-amber-500"
                      : "bg-zinc-700 hover:bg-zinc-500"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Foto anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-amber-500/50 hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Próxima foto"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:border-amber-500/50 hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
