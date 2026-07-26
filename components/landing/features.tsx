import {
  Shirt,
  Sparkles,
  CloudSun,
  BrainCircuit,
  History,
  ShoppingBag,
} from "lucide-react";
import { Reveal, SectionEyebrow } from "./reveal";

const features = [
  {
    icon: Shirt,
    title: "Digital wardrobe",
    description:
      "Snap, batch-upload, or import screenshots. AI removes backgrounds and tags every item automatically.",
  },
  {
    icon: BrainCircuit,
    title: "Style DNA",
    description:
      "A living profile of your taste — Minimalist 60%, Streetwear 20%, Formal 20% — that sharpens with every wear.",
  },
  {
    icon: CloudSun,
    title: "Weather-aware",
    description:
      "Live temperature, humidity, and UV feed straight into every recommendation, not just a five-day icon.",
  },
  {
    icon: Sparkles,
    title: "Outfit generator",
    description:
      "Three complete looks in seconds, each scored for comfort, weather fit, formality, and color harmony.",
  },
  {
    icon: History,
    title: "Fashion memory",
    description:
      "Remembers what you wore last week, what you rejected, and what you never repeat — so it never gets stale.",
  },
  {
    icon: ShoppingBag,
    title: "Shopping assistant",
    description:
      "Photograph something in-store and learn instantly whether it fills a real gap or duplicates what you own.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-28 sm:py-36">
      <div className="container">
        <Reveal className="mx-auto max-w-xl text-center">
          <SectionEyebrow>What it does</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            One stylist, every layer of getting dressed
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05} className="bg-background p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-styliq-gradient-soft">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-5 text-[15px] font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
