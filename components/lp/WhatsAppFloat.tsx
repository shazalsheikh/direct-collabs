import { whatsappLink } from "@/lib/site.config";

/** Floating WhatsApp button, bottom right, sitting above the sticky plans bar. A question answered before paying is the best trust signal. */
/** `low`: no sticky bar on the page, so sit in the corner instead of above one. */
export function WhatsAppFloat({ low = false }: { low?: boolean }) {
  const wa = whatsappLink("Hi, I have a question about DirectCollabs.");
  if (!wa) return null;
  return (
    <a
      href={wa}
      target="_blank"
      rel="noopener"
      aria-label="Ask us on WhatsApp"
      className={`fixed right-4 ${low ? "bottom-5 sm:bottom-6" : "bottom-[92px] sm:bottom-[96px]"} z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 sm:right-6`}
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
      </svg>
    </a>
  );
}
