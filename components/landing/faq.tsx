import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal, SectionEyebrow } from "./reveal";

const faqs = [
  {
    q: "Is this a shopping or ecommerce site?",
    a: "No. StylIQ never sells clothes or takes a commission. It's a stylist for what you already own, and it only suggests buying something when there's a genuine gap.",
  },
  {
    q: "How does it recognize my clothes?",
    a: "Every photo runs through AI vision that detects category, color, material, fit, and even printed text on graphics, so it can avoid recommending something inappropriate for an interview.",
  },
  {
    q: "Does it get smarter over time?",
    a: "Yes. Every accepted or rejected suggestion, every worn outfit, and every 👍 or 👎 feeds its memory of your taste, comfort preferences, and style evolution.",
  },
  {
    q: "Can I use it without a subscription?",
    a: "The Free plan covers up to 25 wardrobe items with daily suggestions, no credit card required. Upgrade whenever your wardrobe outgrows it.",
  },
  {
    q: "What happens to my photos?",
    a: "Images are stored securely and used only to power your own recommendations — never shared, sold, or used to train models for other users.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-28 sm:py-36">
      <div className="container">
        <Reveal className="mx-auto max-w-xl text-center">
          <SectionEyebrow>FAQ</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Questions, answered
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-14 max-w-2xl">
          <Accordion type="single" collapsible>
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
