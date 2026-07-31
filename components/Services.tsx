import { Eye, Lock, Shield, Users } from "lucide-react";

const services = [
  {
    title: "Segurança de Eventos e Festas",
    description:
      "Presença ostensiva em shows, festas e eventos privados, com controle de fluxo e prevenção de incidentes.",
    icon: Users,
  },
  {
    title: "Contenção Ostensiva",
    description:
      "Atuação na linha de frente para conter riscos, manter a ordem e garantir resposta rápida a situações críticas.",
    icon: Shield,
  },
  {
    title: "Vigia Patrimonial",
    description:
      "Monitoramento atento do patrimônio, perímetro e pontos sensíveis — vigilância com disciplina e constância.",
    icon: Eye,
  },
  {
    title: "Controle de Acesso",
    description:
      "Triagem de entrada, identificação e organização do acesso para proteger pessoas e o ambiente do evento.",
    icon: Lock,
  },
];

export function Services() {
  return (
    <section id="servicos" className="border-t border-zinc-800/80 bg-zinc-950 py-12 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-500 sm:text-sm">
            Serviços
          </p>
          <h2 className="font-display text-3xl font-normal uppercase tracking-wide text-zinc-50 sm:text-4xl">
            O que eu entrego
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:mt-4 sm:text-base">
            Soluções de segurança privada especializadas para quem precisa de
            presença firme e resultado no dia a dia da operação.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="rounded-2xl border border-zinc-800 bg-slate-900/50 p-6 shadow-lg shadow-black/20 transition-colors hover:border-amber-500/40"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-zinc-50">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
