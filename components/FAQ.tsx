"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  location?: string;
}

const FAQ = ({ location }: FAQProps) => {
  const locationText = location || "Bangalore";

  const faqs = [
    { question: `How do I sell my used laptop online in ${locationText}?`, answer: "Choose your brand and model, then share the processor, memory, storage, and working condition. Submit your contact details and pincode so the team can discuss assessment, pickup, and payment." },
    { question: "How much is my old laptop worth?", answer: "Resale value depends on the exact model, processor generation, RAM, storage, age, battery, display, and repair history. Compare offers for the same configuration and disclose faults. Confirm the assessed amount before completing the sale." },
    { question: "Which laptop brands can I sell?", answer: "Browse Apple MacBook, Dell, HP, Lenovo, ASUS, Acer, and other brands in the catalog. Model availability and acceptance depend on the device and condition. Contact the team if your model is missing." },
    { question: "When will I receive payment?", answer: "Confirm the payment method and timing with the team when arranging assessment. Check the final offer after inspection and verify receipt in your own account before completing the handover." },
    { question: `Is laptop pickup available in ${locationText}?`, answer: "Share your six-digit pincode and complete address to check pickup coverage and timing. Confirm collection conditions before booking; available slots depend on your location." },
    { question: "Can I sell a broken or damaged laptop?", answer: "Describe screen damage, battery or charging faults, liquid exposure, and startup problems before booking. Acceptance and pricing depend on the model and issue. Protect any files on the storage even if the laptop no longer starts." },
    { question: "How should I prepare my laptop for sale?", answer: "Back up files, record your specifications, sign out of accounts, and follow the manufacturer reset instructions. Remove Find My or device management restrictions where applicable and keep the charger and proof of ownership ready." },
    { question: "Can I sell a used desktop computer too?", answer: "Yes. Choose the desktop category for a tower or all-in-one. Share its processor, RAM, storage, graphics, and working condition, and list the monitor, keyboard, mouse, and cables separately." },
  ];

  return (
    <section className="py-10 sm:py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight sm:text-4xl mb-3 sm:mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-sm sm:text-lg">
              Everything you need to know about selling your laptop in {locationText}
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-2 sm:space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-background border rounded-xl sm:rounded-lg px-4 sm:px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left hover:no-underline py-3 sm:py-4">
                  <span className="font-semibold text-sm sm:text-base pr-2">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-3 sm:pb-4 text-xs sm:text-sm leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
