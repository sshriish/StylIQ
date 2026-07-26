import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";

const columns = [
  {
    title: "Product",
    links: ["Features", "AI Stylist", "Pricing", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security"],
  },
];

export function Footer() {
  return (
    <>
      <section className="py-28 text-center sm:py-32">
        <div className="container">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Stop staring at a full closet with nothing to wear
            </h2>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/sign-up">
                  Start Free <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border py-16">
        <div className="container grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-styliq-gradient">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">
                Styl<span className="text-gradient">IQ</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A personal AI stylist that learns your wardrobe, body, and
              taste — not another shopping app.
            </p>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-sm font-medium">{c.title}</p>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="container mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} StylIQ. All rights reserved.</p>
          <p>Built for people who are done thinking about what to wear.</p>
        </div>
      </footer>
    </>
  );
}
