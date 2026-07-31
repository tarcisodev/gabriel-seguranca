import Image from "next/image";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2.5 sm:px-6 sm:py-4">
        <a href="#topo" className="group inline-flex shrink-0 items-center gap-2">
          <Image
            src="/brasao-gabriel.png"
            alt="Gabriel Luis — Segurança Especializada"
            width={96}
            height={96}
            className="h-12 w-12 object-contain sm:h-16 sm:w-16"
            priority
          />
          <span className="sr-only">Gabriel Luis — Segurança Especializada</span>
        </a>
        <WhatsAppButton
          label="WhatsApp"
          size="md"
          variant="whatsapp"
          className="shrink-0"
        />
      </div>
    </header>
  );
}
