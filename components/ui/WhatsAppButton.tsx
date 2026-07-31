import { WHATSAPP_URL } from "@/lib/constants";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.139-1.633-.79-1.886-.88-.253-.089-.436-.139-.62.139-.183.278-.708.88-.867 1.061-.159.178-.318.2-.591.07-.272-.139-1.148-.423-2.186-1.35-.807-.719-1.353-1.608-1.511-1.88-.159-.278-.017-.428.12-.566.123-.12.272-.314.408-.472.136-.157.181-.272.272-.453.09-.181.045-.339-.023-.478-.067-.139-.62-1.495-.849-2.048-.224-.539-.451-.466-.62-.475l-.528-.01c-.181 0-.475.068-.722.339-.247.272-.946.923-.946 2.25s.969 2.611 1.104 2.789c.136.178 1.907 2.912 4.62 4.083.646.278 1.15.445 1.543.57.649.206 1.239.177 1.705.107.52-.078 1.633-.668 1.865-1.312.232-.645.232-1.197.162-1.312-.07-.114-.253-.181-.53-.319z" />
      <path d="M12.004 2C6.486 2 2 6.338 2 11.7c0 1.71.46 3.38 1.335 4.86L2.07 21.77a.5.5 0 0 0 .61.61l5.35-1.24A10.3 10.3 0 0 0 12.004 21.4C17.522 21.4 22 17.062 22 11.7S17.522 2 12.004 2zm0 17.7a8.6 8.6 0 0 1-4.39-1.2l-.314-.186-3.176.736.73-3.05-.205-.326A8.34 8.34 0 0 1 3.7 11.7c0-4.443 3.73-8.05 8.304-8.05S20.3 7.257 20.3 11.7c0 4.443-3.722 8-8.296 8z" />
    </svg>
  );
}

type WhatsAppButtonProps = {
  label?: string;
  shortLabel?: string;
  className?: string;
  size?: "md" | "lg";
  /** amber = destaque secundário no header; whatsapp = CTA principal verde */
  variant?: "whatsapp" | "amber";
};

export function WhatsAppButton({
  label = "Falar no WhatsApp agora",
  shortLabel,
  className = "",
  size = "lg",
  variant = "whatsapp",
}: WhatsAppButtonProps) {
  const sizeClasses =
    size === "lg"
      ? "min-h-14 px-6 py-4 text-base sm:min-h-16 sm:px-8 sm:py-5 sm:text-lg"
      : "min-h-10 px-3.5 py-2 text-xs sm:px-4 sm:py-2.5 sm:text-sm";

  const variantClasses =
    variant === "whatsapp"
      ? "bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:bg-[#20bd5a] focus-visible:outline-[#25D366]"
      : "bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400 focus-visible:outline-amber-500";

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl font-bold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-3 ${sizeClasses} ${variantClasses} ${className}`}
    >
      <WhatsAppIcon
        className={
          size === "lg"
            ? "h-6 w-6 shrink-0 sm:h-7 sm:w-7"
            : "h-4 w-4 shrink-0 sm:h-5 sm:w-5"
        }
      />
      {shortLabel ? (
        <>
          <span className="sm:hidden">{shortLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </a>
  );
}

export { WhatsAppIcon };
