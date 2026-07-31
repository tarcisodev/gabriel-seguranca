import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function ContactCTA() {
  return (
    <section
      id="contato"
      className="border-t border-zinc-800/80 bg-zinc-950 px-5 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#25D366]/30 bg-gradient-to-b from-[#25D366]/10 to-transparent px-5 py-10 text-center sm:px-10 sm:py-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#25D366] sm:text-sm">
          Contato direto
        </p>
        <h2 className="font-display text-3xl font-normal uppercase tracking-wide text-zinc-50 sm:text-4xl">
          Precisa de segurança agora?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm text-zinc-400 sm:text-base">
          Fale com o Gabriel pelo WhatsApp e peça seu orçamento. Atendimento
          rápido para eventos, festas, vigia e contenção ostensiva.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <WhatsAppButton
            label="Chamar no WhatsApp"
            shortLabel="Chamar no WhatsApp"
            className="w-full max-w-sm sm:w-auto"
          />
          <p className="text-xs text-zinc-500 sm:text-sm">
            Abre o WhatsApp com a mensagem pronta
          </p>
        </div>
      </div>
    </section>
  );
}
