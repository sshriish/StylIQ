import { Reveal, SectionEyebrow } from "./reveal";

const quotes = [
  {
    quote:
      "It caught that my denim jacket had sat unworn for three months before I noticed. Now it's back in rotation.",
    name: "Priya N.",
    role: "Product Designer",
  },
  {
    quote:
      "I stopped buying the same white sneaker four times. The gap analysis alone paid for the year.",
    name: "Marcus T.",
    role: "Software Engineer",
  },
  {
    quote:
      "It asks better questions than most people would before recommending an outfit for a first date.",
    name: "Elena R.",
    role: "Marketing Lead",
  },
];

export function Testimonials() {
  return (
    <section className="py-28 sm:py-36">
      <div className="container">
        <Reveal className="mx-auto max-w-xl text-center">
          <SectionEyebrow>Early users</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Trusted with the closet, not just the calendar
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-7">
                <p className="text-[15px] leading-relaxed text-foreground/90">
                  &ldquo;{q.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-styliq-gradient-soft" />
                  <div>
                    <p className="text-sm font-medium">{q.name}</p>
                    <p className="text-xs text-muted-foreground">{q.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
