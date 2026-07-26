import { Check, X } from "lucide-react";
import { Reveal, SectionEyebrow } from "./reveal";

export function ShoppingAssistant() {
  return (
    <section className="py-28 sm:py-36">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <SectionEyebrow>Shopping assistant</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Before you buy, know if it's worth it
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">
            Photograph anything while you shop. StylIQ checks it
            against what you already own — no more fifth black t-shirt, no
            more impulse buys that never leave the closet.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-charcoal-950/5">
            <div className="aspect-video w-full rounded-xl bg-styliq-gradient-soft" />
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Duplicate risk</span>
                <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                  <Check className="h-4 w-4" /> Low
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Fills wardrobe gap</span>
                <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                  <Check className="h-4 w-4" /> Beige chinos, yes
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Outfits it unlocks</span>
                <span className="font-medium">7 new combinations</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Similar item already owned</span>
                <span className="flex items-center gap-1.5 font-medium text-rose-500">
                  <X className="h-4 w-4" /> None found
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
