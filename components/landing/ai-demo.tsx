import { Sparkles } from "lucide-react";
import { Reveal, SectionEyebrow } from "./reveal";

export function AiDemo() {
  return (
    <section id="ai-demo" className="border-y border-border bg-secondary/40 py-28 sm:py-36">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <SectionEyebrow>See it think</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            It explains every choice, never just a rating
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground">
            Ask it anything — an interview, a first date, meeting her parents.
            StylIQ asks the follow-up questions a real stylist would,
            then tells you exactly why an outfit works.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-charcoal-950/5">
            <div className="flex items-start justify-end gap-3">
              <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-secondary px-4 py-2.5 text-sm">
                I'm meeting my girlfriend's parents this weekend. Help.
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-styliq-gradient">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div className="max-w-[85%] space-y-2 rounded-2xl rounded-tl-sm bg-styliq-gradient-soft px-4 py-3 text-sm">
                <p>
                  Good pressure to have. Quick check — is it a home dinner or
                  a restaurant, and how formal is the household?
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start justify-end gap-3">
              <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-secondary px-4 py-2.5 text-sm">
                Home dinner, fairly traditional.
              </div>
            </div>

            <div className="mt-4 flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-styliq-gradient">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div className="max-w-[90%] space-y-1.5 rounded-2xl rounded-tl-sm bg-styliq-gradient-soft px-4 py-3 text-sm leading-relaxed">
                <p>
                  Your navy overshirt over the white oxford, with the taupe
                  chinos — it reads put-together without trying hard, and
                  skips anything graphic that could misfire at a first
                  dinner. Want two backup options?
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
