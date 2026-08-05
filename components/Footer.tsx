import Image from "next/image";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <Image
            src="/brasao-gabriel.png"
            alt="Brasão Gabriel Luis"
            width={56}
            height={56}
            className="h-14 w-14 object-contain"
          />
          <div>
            <p className="font-bold text-zinc-100">
              {SITE_NAME} — {SITE_TAGLINE}
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              © {year} {SITE_NAME}. Todos os direitos reservados.
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Desenvolvido por{" "}
              <a
                href="https://tarciso.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 underline-offset-2 transition-colors hover:text-zinc-200 hover:underline"
              >
                tarciso.dev
              </a>
            </p>
          </div>
        </div>
        <WhatsAppButton label="WhatsApp" size="md" className="shrink-0" />
      </div>
    </footer>
  );
}
