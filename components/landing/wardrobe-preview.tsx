import { Camera, Layers, Wand2 } from "lucide-react";
import { Reveal, SectionEyebrow } from "./reveal";

const swatches = [
  { label: "Oxford Shirt", tone: "bg-charcoal-100", tag: "Business · Cotton" },
  { label: "Denim Jacket", tone: "bg-indigo/15", tag: "Casual · 94 days idle" },
  { label: "Chinos", tone: "bg-charcoal-200", tag: "Smart-casual · Slim" },
  { label: "Leather Sneakers", tone: "bg-violet/15", tag: "All-season · Neutral" },
];

export function WardrobePreview() {
  return (
    <section className="py-28 sm:py-36">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-4">
            {swatches.map((s, i) => (
              <div
                key={s.label}
                className={`rounded-xl border border-border p-5 ${i % 2 === 1 ? "mt-8" : ""}`}
              >
                <div className={`aspect-[3/4] w-full rounded-lg ${s.tone}`} />
                <p className="mt-3 text-sm font-medium">{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.tag}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <SectionEyebrow>Digital wardrobe</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Every item, catalogued in seconds
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">
            Photograph one piece or thirty at once. Backgrounds vanish,
            colors and fabric get detected, and even printed text on a
            graphic tee is read — so it's never suggested for an interview.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Camera className="h-4 w-4 text-primary" /> Camera, gallery, or
              shopping-screenshot import
            </li>
            <li className="flex items-center gap-3">
              <Layers className="h-4 w-4 text-primary" /> Batch upload 20–30
              photos or a whole folder
            </li>
            <li className="flex items-center gap-3">
              <Wand2 className="h-4 w-4 text-primary" /> Auto background
              removal, cropping, and enhancement
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
