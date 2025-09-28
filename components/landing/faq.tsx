import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do you ensure guards are on time?",
    answer:
      "We use a combination of digital check-in systems, 24/7 supervision from our control room, and rigorous scheduling management to ensure our officers are always punctual and reliable.",
  },
  {
    question: "Are your officers licensed and trained?",
    answer:
      "Absolutely. All our officers are fully SIA-licensed and undergo comprehensive training that exceeds industry standards, including BS 7858 vetting and DBS checks. We also provide site-specific inductions for every assignment.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We provide tailored security solutions for a wide range of sectors, including Educational Establishments, Distribution & Warehousing, Commercial & Retail, Residential Communities, and Events.",
  },
  {
    question: "How do you handle emergencies?",
    answer:
      "Our 24/7 UK-based control room is the hub for all emergency responses. Officers follow strict, documented procedures, and our control room team coordinates with emergency services to ensure swift and effective incident management.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl heading-black">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg body-gray">
            Have questions? We have answers. Find out more about our services and
            procedures.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
