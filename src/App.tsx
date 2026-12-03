import { MotionConfig } from "motion/react";
import { Closing } from "./components/sections/Closing";
import { Faq } from "./components/sections/Faq";
import { Footer } from "./components/sections/Footer";
import { Header } from "./components/sections/Header";
import { Hero } from "./components/sections/Hero";
import { HowItWorks } from "./components/sections/HowItWorks";
import { Ledger } from "./components/sections/Ledger";
import { Pricing } from "./components/sections/Pricing";
import { Stop } from "./components/sections/Stop";
import { site } from "./content";

/**
 * Page layout. Sections render top to bottom in this order; reorder or remove them here.
 * All copy, links, prices and colours come from src/content.ts.
 */
export default function App() {
  return (
    // reducedMotion="user": people who ask their system for less motion get a still page.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="start-button sr-only z-[60] focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {site.skipLink}
      </a>
      <div className="relative">
        {/* The top bar sits over the first screen; it is not fixed. */}
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <HowItWorks />
          <Ledger />
          <Stop />
          <Pricing />
          <Faq />
          <Closing />
        </main>
      </div>
      <Footer />
    </MotionConfig>
  );
}
