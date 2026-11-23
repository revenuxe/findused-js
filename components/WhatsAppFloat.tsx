import Link from "next/link";
export default function WhatsAppFloat() { return <Link href="/contact" className="fixed bottom-6 right-6 z-40 hidden rounded-full border bg-background px-5 py-3 text-sm font-medium shadow-lg md:block">Currently offline</Link>; }
