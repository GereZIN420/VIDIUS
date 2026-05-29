import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "555491006651";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
      aria-label="Abrir WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}
