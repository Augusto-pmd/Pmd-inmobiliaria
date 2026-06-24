import { SITE } from "@/lib/constants";
import { WhatsAppIcon } from "../icons";

export function WhatsAppFloat() {
  const text = encodeURIComponent(
    "Hola PMD Inmobiliaria, quería hacer una consulta."
  );
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elevated transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
