"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StitchMotif } from "./stitch-motif";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-28 pt-40 sm:pb-36 sm:pt-48">
      {/* ambient gradient mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-indigo/20 blur-[140px] dark:bg-indigo/25" />
        <div className="absolute right-[8%] top-[20%] h-[380px] w-[380px] rounded-full bg-violet/15 blur-[130px]" />
      </div>

      <div className="container relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-styliq-gradient" />
            Now learning from over 40 style signals
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-balance text-5xl font-semibold leading-[1.08] tracking-tight sm:text-7xl"
          >
            Your wardrobe
            <br />
            finally has a <span className="text-gradient">brain.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-balance text-lg text-muted-foreground"
          >
            Upload your clothes once. Let AI style you forever — outfits built
            from what you own, your body, the weather, and years of taste it
            never forgets.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Button asChild size="lg">
              <Link href="/sign-up">
                Start Free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#ai-demo">
                <PlayCircle className="h-4 w-4" /> Watch Demo
              </a>
            </Button>
          </motion.div>

          <p className="mt-5 text-xs text-muted-foreground">
            No credit card required · Free for your first 25 items
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative mx-auto mt-20 max-w-3xl"
        >
          <div className="rounded-2xl border border-border bg-card/60 p-8 shadow-2xl shadow-charcoal-950/5 backdrop-blur">
            <StitchMotif className="h-auto w-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
