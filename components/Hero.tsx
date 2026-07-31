import Image from "next/image";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-x-clip hero-glow pt-20 pb-12 sm:pt-28 sm:pb-20"
    >
      <div className="noise-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 sm:gap-10 sm:px-6 lg:grid-cols-2 lg:gap-10">
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative flex max-w-[min(100%,20rem)] justify-center sm:max-w-[28rem] lg:max-w-none">
            <div
              className="absolute inset-0 -m-4 rounded-full bg-amber-500/10 blur-3xl sm:-m-8"
              aria-hidden="true"
            />
            <Image
              src="/brasao-gabriel.png"
              alt="Brasão Gabriel Luis — Segurança Especializada e Contenção Ostensiva"
              width={900}
              height={900}
              className="relative h-auto w-full max-w-[18rem] object-contain drop-shadow-2xl sm:max-w-[26rem] lg:max-w-[40rem]"
              priority
              sizes="(max-width: 640px) 18rem, (max-width: 1024px) 26rem, 40rem"
            />
          </div>
        </div>

        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-500 sm:mb-4 sm:text-sm sm:tracking-[0.2em]">
            Segurança Privada Especializada
          </p>
          <h1 className="font-display mx-auto max-w-[18ch] text-[2rem] font-normal uppercase leading-[1.1] tracking-wide text-zinc-50 sm:mx-0 sm:max-w-3xl sm:text-5xl lg:text-6xl">
            Proteção e Ordem na Linha de Frente
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:mx-0 sm:mt-6 sm:max-w-2xl sm:text-lg">
            Contenção ostensiva, controle de acesso e segurança de eventos, festas
            e vigia patrimonial — com postura firme e presença que transmite
            autoridade.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:mt-10 lg:items-start">
            <WhatsAppButton
              label="Falar no WhatsApp agora"
              shortLabel="Falar no WhatsApp"
              className="w-full max-w-sm sm:w-auto sm:max-w-none"
            />
            <p className="text-xs text-zinc-500 sm:text-sm">
              Toque e envie uma mensagem · Orçamento sem compromisso
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
