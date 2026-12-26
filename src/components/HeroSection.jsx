import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDownRight, Compass, Sparkles } from "lucide-react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { PortalScene } from "@/components/PortalScene";
import { EVENT_DATE, REGISTER_URL } from "@/data/eventData";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export const HeroSection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [isExpired, setIsExpired] = useState(
    () => Date.now() >= EVENT_DATE.getTime()
  );

  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const checkExpiry = () => {
      if (Date.now() >= EVENT_DATE.getTime()) {
        setIsExpired(true);
      }
    };
    const timer = setInterval(checkExpiry, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleExploreClick = () => {
    const scheduleEl = document.querySelector("#schedule");
    if (window.__lenis && scheduleEl) {
      window.__lenis.scrollTo(scheduleEl, { offset: -64 });
    } else if (scheduleEl) {
      scheduleEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="inspiria"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#050707] pt-24 pb-16 md:pt-28 md:pb-20"
    >
      {/* Royal Emerald Multiverse Radial Depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(6, 61, 50, 0.42) 0%, rgba(2, 37, 31, 0.3) 34%, rgba(5, 7, 7, 0.96) 76%)",
        }}
      />

      {/* Central 3D Emerald Dimensional Portal */}
      <PortalScene isMobile={isMobile} reducedMotion={reducedMotion} />

      {/* Subtle architectural vignette so typography stays crystal clear */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(5, 7, 7, 0.12) 0%, rgba(5, 7, 7, 0.56) 60%, rgba(5, 7, 7, 0.92) 100%)",
        }}
      />

      {/* Hero Foreground Content */}
      <div
        ref={contentRef}
        className="relative z-10 container mx-auto px-4 text-center max-w-5xl flex flex-col items-center"
      >
        {/* Royal Crest Tagline */}
        <div className="hero-stagger inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#C5A45A]/30 bg-[#02251F]/65 backdrop-blur-md mb-6 md:mb-8">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A45A]" />
          <span className="text-[10px] sm:text-xs tracking-[0.34em] uppercase font-medium text-[#C5A45A]">
            BEYOND THE IMAGINABLE
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#C5A45A]" />
        </div>

        {/* Main Cinematic Title */}
        <h1 className="hero-stagger font-display font-bold tracking-[0.04em] leading-[0.94] mb-5 md:mb-7 select-none">
          <span className="block text-[clamp(2.85rem,10.5vw,7.4rem)] text-silver-gradient drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)]">
            INSPIRIA{" "}
            <span className="text-gold-gradient drop-shadow-[0_0_28px_rgba(0,184,148,0.35)]">
              6.0
            </span>
          </span>
        </h1>

        {/* Concise Royal Subtitle */}
        <p className="hero-stagger max-w-xl text-xs sm:text-sm md:text-base text-[#AEB7B5]/90 tracking-wide leading-relaxed mb-8 md:mb-10 px-2">
          The Annual Techno-Management Symposium of{" "}
          <span className="text-white font-medium">TPC-PCE</span> — Enter the Emerald Multiverse.
        </p>

        {/* Live Countdown */}
        {!isExpired && (
          <div className="hero-stagger mb-9 md:mb-11">
            <CountdownTimer targetDate={EVENT_DATE} />
          </div>
        )}

        {/* Primary Action Row: Explore + Register */}
        <div className="hero-stagger flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleExploreClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full border border-[#C5A45A]/55 bg-[#02251F]/70 hover:bg-[#063D32]/90 text-[#F2E2B6] font-medium text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:border-[#C5A45A] hover:shadow-gold backdrop-blur-md"
          >
            <Compass className="w-4 h-4 text-[#C5A45A]" />
            <span>Explore</span>
          </button>

          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <span className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-full bg-gradient-to-r from-[#063D32] via-[#00B894] to-[#063D32] bg-[length:200%_auto] hover:bg-right text-[#050707] font-bold text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-500 shadow-[0_0_32px_rgba(0,184,148,0.35)] hover:shadow-[0_0_44px_rgba(0,184,148,0.55)] border border-[#C5A45A]/60">
              <span>Register</span>
              <ArrowDownRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>

      {/* Bottom seamless fade into Event Schedule */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to top, #050707 0%, rgba(5, 7, 7, 0.7) 45%, transparent 100%)",
        }}
      />
    </section>
  );
};
