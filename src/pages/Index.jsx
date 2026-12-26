import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { EventSchedule } from "@/components/EventSchedule";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

// Loaded only when the intro is actually going to play
const CinematicIntro = lazy(() =>
  import("@/components/CinematicIntro").then((m) => ({ default: m.CinematicIntro }))
);

// Plays on every page load, except for people who prefer reduced motion.
// Anyone can still start it with the "Watch intro" button.
const Index = () => {
  const [showIntro, setShowIntro] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const closeIntro = useCallback(() => setShowIntro(false), []);

  // Stop the page scrolling behind the intro
  useEffect(() => {
    if (!showIntro) return;
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [showIntro]);

  return (
    <main className="min-h-screen relative bg-[#050707] text-[#AEB7B5]">
      {showIntro && (
        <Suspense fallback={<div className="fixed inset-0 z-[100] bg-black" />}>
          <CinematicIntro onComplete={closeIntro} />
        </Suspense>
      )}
      <AmbientBackdrop />
      {!showIntro && (
        <button
          type="button"
          onClick={() => setShowIntro(true)}
          className="fixed bottom-4 left-4 z-50 px-4 py-2 rounded-full border border-[#C5A45A]/60 bg-[#050707]/90 text-xs text-[#F2E2B6]"
        >
          Watch intro
        </button>
      )}
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <EventSchedule />
        <Testimonials />
        <Footer />
      </div>
    </main>
  );
};

export default Index;
