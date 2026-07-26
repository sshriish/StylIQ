import { Reveal, SectionEyebrow } from "./reveal";

const outfits = [
  {
    name: "Confident & Sharp",
    scores: { Comfort: 82, Weather: 91, Professional: 95 },
  },
  {
    name: "Relaxed Layer",
    scores: { Comfort: 96, Weather: 84, Professional: 60 },
  },
  {
    name: "Trend Forward",
    scores: { Comfort: 75, Weather: 78, Professional: 70 },
  },
];

export function StylistPreview() {
  return (
    <section id="stylist" className="border-y border-border bg-secondary/40 py-28 sm:py-36">
      <div className="container">
        <Reveal className="mx-auto max-w-xl text-center">
          <SectionEyebrow>Outfit generator</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Three options. Every time. Never the same twice.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {outfits.map((o, i) => (
            <Reveal key={o.name} delay={i * 0.08}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="aspect-[3/4] rounded-xl bg-styliq-gradient-soft" />
                <p className="mt-4 text-sm font-semibold">{o.name}</p>
                <div className="mt-4 space-y-2.5">
                  {Object.entries(o.scores).map(([k, v]) => (
                    <div key={k}>
                      <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                        <span>{k}</span>
                        <span>{v}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-secondary">
                        <div
                          className="h-1.5 rounded-full bg-styliq-gradient"
                          style={{ width: `${v}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
