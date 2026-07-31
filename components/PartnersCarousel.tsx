"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ExternalLink } from "lucide-react";
import { useEffect } from "react";

const partners = [
  {
    src: "/logo-souza-fenix.png",
    alt: "Grupo Souza Fênix",
    label: "Grupo Souza Fênix",
  },
  {
    src: "/logo-tri-servicos.png",
    alt: "TRI Serviços",
    label: "TRI Serviços",
  },
  {
    src: "/logo-tatico-brasil.png",
    alt: "Tático Brasil Security — Clube Tático Brasil",
    label: "Curso de Vigilante",
    href: "https://clubetaticobrasil.com.br/",
  },
];

/** Duplicado para manter o carrossel em loop fluido */
const slides = [...partners, ...partners, ...partners];

export function PartnersCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    dragFree: true,
  });

  useEffect(() => {
    if (!emblaApi) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const interval = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 3000);

    return () => window.clearInterval(interval);
  }, [emblaApi]);

  return (
    <section
      id="experiencia"
      className="border-t border-zinc-800/80 bg-slate-900/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-500 sm:text-sm">
            Experiência e Formação
          </p>
          <h2 className="font-display text-3xl font-normal uppercase tracking-wide text-zinc-50 sm:text-4xl">
            Onde já atuei
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:mt-4 sm:text-base">
            Empresas onde atuei e formação em vigilante pelo Clube Tático Brasil
            (Tático Brasil Security).
          </p>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {slides.map((partner, index) => {
              const content = (
                <div className="flex h-44 flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 px-6 py-4 transition-colors hover:border-amber-500/40 sm:h-48">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={partner.src}
                    alt={partner.alt}
                    className="max-h-28 w-auto max-w-full object-contain"
                  />
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-400">
                    {partner.label}
                    {"href" in partner && partner.href ? (
                      <ExternalLink className="h-3 w-3 text-amber-500" aria-hidden="true" />
                    ) : null}
                  </span>
                </div>
              );

              return (
                <div
                  key={`${partner.alt}-${index}`}
                  className="min-w-0 flex-[0_0_80%] sm:flex-[0_0_45%] md:flex-[0_0_32%]"
                >
                  {"href" in partner && partner.href ? (
                    <a
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-500">
          Formação:{" "}
          <a
            href="https://clubetaticobrasil.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-amber-500 transition-colors hover:text-amber-400"
          >
            Curso de Vigilante — Clube Tático Brasil
          </a>
        </p>
      </div>
    </section>
  );
}
