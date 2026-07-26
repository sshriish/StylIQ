import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { AiDemo } from "@/components/landing/ai-demo";
import { WardrobePreview } from "@/components/landing/wardrobe-preview";
import { StylistPreview } from "@/components/landing/stylist-preview";
import { ShoppingAssistant } from "@/components/landing/shopping-assistant";
import { Testimonials } from "@/components/landing/testimonials";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AiDemo />
        <WardrobePreview />
        <StylistPreview />
        <ShoppingAssistant />
        <Testimonials />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
