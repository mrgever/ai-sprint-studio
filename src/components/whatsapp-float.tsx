const whatsappHref =
  process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "https://wa.me/15551234567";

export function WhatsAppFloat() {
  return (
    <a
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-xl font-black text-white shadow-[0_20px_40px_rgba(37,211,102,0.35)] transition-transform hover:-translate-y-1"
      href={whatsappHref}
      rel="noreferrer"
      target="_blank"
    >
      WA
    </a>
  );
}
