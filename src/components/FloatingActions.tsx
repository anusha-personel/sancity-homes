import { WHATSAPP_MESSAGE } from "@/lib/config";
import { telLink, waLink } from "@/lib/format";

export function FloatingActions({ phone, whatsapp }: { phone: string; whatsapp: string }) {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
      <a href={telLink(phone)} aria-label="Call SANCITY HOMES" className="grid h-14 w-14 place-items-center rounded-full bg-gold text-navy shadow-xl sm:hidden">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .6 3.6 1 1 0 0 1-.25 1Z" /></svg>
      </a>
      <a href={waLink(whatsapp, WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" aria-label="Chat with SANCITY HOMES on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition-transform hover:scale-105">
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="1.8" d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
          <path fill="currentColor" d="M8.8 7.6c.3 0 .5 0 .7.5l.8 1.9c.1.2 0 .4-.1.5l-.6.7c.8 1.5 2 2.6 3.5 3.300l.7-.8c.1-.2.3-.2.5-.1l1.8.9c.2.1.3.2.3.4 0 .9-.7 1.7-1.6 1.900-3 .6-8-4.200-7.500-6.900.2-1.300 1-2.300 1.500-2.300Z" />
        </svg>
      </a>
    </div>
  );
}
