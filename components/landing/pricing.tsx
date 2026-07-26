import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, SectionEyebrow } from "./reveal";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try the stylist with a starter wardrobe.",
    features: [
      "Up to 25 wardrobe items",
      "Daily outfit suggestion",
      "Basic weather intelligence",
      "Style DNA snapshot",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Stylist",
    price: "$12",
    period: "/ month",
    description: "The full personal stylist experience.",
    features: [
      "Unlimited wardrobe items",
      "Unlimited AI chat & outfit generation",
      "Shopping assistant & gap analysis",
      "Style evolution & sustainability tracking",
      "Outfit inspiration recreation",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Household",
    price: "$20",
    period: "/ month",
    description: "For couples and families styling together.",
    features: [
      "Everything in Stylist",
      "Up to 4 linked profiles",
      "Shared laundry & wardrobe health",
      "Priority AI response times",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-y border-border bg-secondary/40 py-28 sm:py-36">
      <div className="container">
        <Reveal className="mx-auto max-w-xl text-center">
          <SectionEyebrow>Pricing</SectionEyebrow>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Simple plans, no dark patterns
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={`flex h-full flex-col rounded-2xl border p-8 ${
                  p.highlighted
                    ? "border-primary bg-card shadow-xl shadow-indigo/10"
                    : "border-border bg-card"
                }`}
              >
                {p.highlighted && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-styliq-gradient px-3 py-1 text-xs font-medium text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="mt-8"
                  variant={p.highlighted ? "default" : "outline"}
                >
                  <Link href="/sign-up">{p.cta}</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
