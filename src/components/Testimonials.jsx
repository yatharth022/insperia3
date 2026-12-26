import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/eventData";
import { useMediaQuery } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

const TestimonialCard = ({ quote, name, branch }) => (
  <article className="group relative flex-none w-[285px] sm:w-[360px] md:w-[410px] h-[245px] sm:h-[265px] mx-3 rounded-2xl doom-citadel-card p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00B894]/65 hover:shadow-emerald">
    {/* Architectural corner accents */}
    <span className="absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-[#C5A45A]/45 transition-colors group-hover:border-[#00B894]" />
    <span className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-[#C5A45A]/45 transition-colors group-hover:border-[#00B894]" />

    <div>
      <Quote className="w-5 h-5 text-[#C5A45A]/60 group-hover:text-[#00B894] transition-colors mb-3 rotate-180" />
      <p className="text-[#D5DCDA] group-hover:text-white text-xs sm:text-sm leading-relaxed transition-colors">
        “{quote}”
      </p>
    </div>

    <div className="pt-4 border-t border-[#C5A45A]/20 flex items-center justify-between gap-3">
      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
          {name}
        </h4>
        <p className="text-[11px] font-medium text-[#00B894] mt-0.5">{branch}</p>
      </div>
      <span className="w-2 h-2 rounded-full bg-[#C5A45A]/70 group-hover:bg-[#00B894] transition-colors" />
    </div>
  </article>
);

export const Testimonials = () => {
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const duplicatedTestimonials = [
    ...TESTIMONIALS,
    ...TESTIMONIALS,
    ...TESTIMONIALS,
    ...TESTIMONIALS,
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (isPaused) setIsPaused(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isPaused]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".testimonials-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-16 md:py-24 overflow-hidden"
    >
      <div className="energy-hairline max-w-4xl mx-auto mb-16 md:mb-20 opacity-70" />

      <div className="container relative z-10 mx-auto px-4 mb-10 md:mb-14 text-center">
        <p className="testimonials-reveal text-[10px] sm:text-xs uppercase tracking-[0.34em] text-[#00B894] font-semibold mb-3">
          Echoes Across The Multiverse
        </p>
        <h2 className="testimonials-reveal font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gold-gradient mb-3">
          Testimonials
        </h2>
        <p className="testimonials-reveal text-sm sm:text-base md:text-lg text-[#AEB7B5] font-medium">
          Student Testimonials
        </p>
      </div>

      {/* Marquee */}
      <div className="testimonials-reveal relative z-10 w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#050707] via-[#050707]/85 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#050707] via-[#050707]/85 to-transparent z-20 pointer-events-none" />

        <div
          className="flex w-max"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`flex shrink-0 animate-loop-scroll ${
              isPaused ? "[animation-play-state:paused]" : ""
            }`}
          >
            {duplicatedTestimonials.map((item, idx) => (
              <TestimonialCard key={`t1-${idx}`} {...item} />
            ))}
          </div>
          <div
            className={`flex shrink-0 animate-loop-scroll ${
              isPaused ? "[animation-play-state:paused]" : ""
            }`}
            aria-hidden="true"
          >
            {duplicatedTestimonials.map((item, idx) => (
              <TestimonialCard key={`t2-${idx}`} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
