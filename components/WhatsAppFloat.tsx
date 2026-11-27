import { whatsappUrl } from "@/lib/business-contact";

export default function WhatsAppFloat() {
  return <a href={whatsappUrl("Hi FindUsed, I need help with my device.")} target="_blank" rel="noopener noreferrer" aria-label="Chat with FindUsed on WhatsApp" className="fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:inline-flex"><img src="/assets/whatsapp.svg" width={24} height={24} alt="" />Chat with us</a>;
}
