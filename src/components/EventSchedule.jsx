import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, MapPin, Phone, Sparkles, X, Maximize2, Shield } from "lucide-react";
import {
  ABOUT_TPC_DATA,
  GALLERY_IMAGES,
  OVERVIEW_DATA,
  SCHEDULE_TABS,
  SPEAKER_DATA,
} from "@/data/eventData";
import { useMediaQuery } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

function TiltPanel({ children, className = "", disabled = false }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export const EventSchedule = () => {
  const [activeTab, setActiveTab] = useState("inspiria");
  const [lightboxImage, setLightboxImage] = useState(null);
  const sectionRef = useRef(null);
  const energyLineRef = useRef(null);
  const timelineWrapRef = useRef(null);
  const spineFillRef = useRef(null);

  const isMobile = useMediaQuery("(max-width: 767px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Initial section header + tab switcher reveal
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".schedule-reveal", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (energyLineRef.current) {
        gsap.fromTo(
          energyLineRef.current,
          { scaleX: 0, opacity: 0.2 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 76%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // One-by-one scroll-driven animations for the Sovereign Doom Timeline inside the Overview tab
  useEffect(() => {
    if (reducedMotion || activeTab !== "inspiria" || !timelineWrapRef.current) return;

    const ctx = gsap.context(() => {
      // Scrubbed vertical emerald energy beam descending down the citadel spine
      if (spineFillRef.current) {
        gsap.fromTo(
          spineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineWrapRef.current,
              start: "top 75%",
              end: "bottom 72%",
              scrub: 0.65,
            },
          }
        );
      }

      // Reveal each timeline milestone card strictly one-by-one as user scrolls down
      const cards = gsap.utils.toArray(".timeline-step-card");
      cards.forEach((card, index) => {
        const isEven = index % 2 === 0;
        const xOffset = isMobile ? 0 : isEven ? -42 : 42;

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 44,
            x: xOffset,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // Light up each central armor node in sequence on scroll
      const nodes = gsap.utils.toArray(".timeline-step-node");
      nodes.forEach((node) => {
        gsap.fromTo(
          node,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: node,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, timelineWrapRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [activeTab, isMobile, reducedMotion]);

  const renderTabContent = () => {
    switch (activeTab) {
      case "inspiria":
        return (
          <div className="space-y-12 md:space-y-16 max-w-5xl mx-auto">
            {/* Sovereign Overview Dossier */}
            <TiltPanel disabled={isMobile || reducedMotion}>
              <div className="relative doom-citadel-card rounded-2xl md:rounded-3xl p-6 sm:p-10 md:p-12 overflow-hidden">
                {/* Doom Citadel Armor Corner Brackets */}
                <span className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#C5A45A]/65" />
                <span className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#C5A45A]/65" />
                <span className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#C5A45A]/65" />
                <span className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#C5A45A]/65" />

                <div className="text-center max-w-3xl mx-auto">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#00B894]/35 bg-[#050707]/65 mb-4">
                    <Shield className="w-3.5 h-3.5 text-[#C5A45A]" />
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#00B894] font-semibold">
                      {OVERVIEW_DATA.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-gold-gradient mb-5">
                    {OVERVIEW_DATA.title}
                  </h3>
                  <p className="text-[#AEB7B5] text-sm sm:text-base md:text-lg leading-relaxed">
                    {OVERVIEW_DATA.description}
                  </p>
                </div>
              </div>
            </TiltPanel>

            {/* One-by-One Scroll-Revealed Sovereign Conduit Timeline */}
            <div ref={timelineWrapRef} className="relative pt-4 pb-6">
              <div className="text-center mb-10 md:mb-14">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.32em] text-[#C5A45A] font-semibold">
                  Scroll The Sovereign Path
                </p>
              </div>

              {/* Central / Left Vertical Energy Conduit Track */}
              <div
                aria-hidden="true"
                className="absolute top-16 bottom-6 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-[#C5A45A]/15"
              >
                <div
                  ref={spineFillRef}
                  className="w-full h-full origin-top bg-gradient-to-b from-[#C5A45A] via-[#00B894] to-[#C5A45A] shadow-[0_0_16px_rgba(0,184,148,0.65)]"
                />
              </div>

              <div className="space-y-8 md:space-y-12">
                {OVERVIEW_DATA.pillars.map((item, idx) => {
                  const isLeft = idx % 2 === 0;
                  return (
                    <div
                      key={item.step}
                      className={`relative flex items-center md:justify-between ${
                        isLeft ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      {/* Timeline Node Emblem */}
                      <div className="timeline-step-node absolute left-5 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 doom-chamfer bg-[#050707] border border-[#C5A45A]/70 flex items-center justify-center rune-node-glow">
                        <span className="font-display text-sm font-bold text-[#00B894]">
                          {item.step}
                        </span>
                      </div>

                      {/* Card Slot */}
                      <div className="w-full pl-14 md:pl-0 md:w-[45%]">
                        <div className="timeline-step-card group relative doom-citadel-card rounded-2xl p-6 sm:p-7 hover:border-[#00B894]/65 transition-all duration-300">
                          {/* Subtle metallic top edge sheen */}
                          <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C5A45A]/55 to-transparent" />

                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="px-3 py-1 doom-chamfer bg-[#063D32]/75 border border-[#00B894]/40 text-[10px] uppercase tracking-[0.22em] text-[#00B894] font-semibold">
                              {item.tag}
                            </span>
                            <span className="text-[11px] font-mono text-[#C5A45A]/70">
                              PHASE {item.step}
                            </span>
                          </div>

                          <h4 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-[#F2E2B6] transition-colors mb-2.5">
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#AEB7B5]/90 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>

                      {/* Desktop Spacer */}
                      <div className="hidden md:block md:w-[45%]" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case "speaker":
        return (
          <TiltPanel disabled={isMobile || reducedMotion} className="max-w-5xl mx-auto">
            <div className="relative doom-citadel-card rounded-2xl md:rounded-3xl overflow-hidden">
              <div className="grid md:grid-cols-12">
                {/* Speaker Portrait Column */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45 }}
                  className="md:col-span-4 p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#063D32]/35 via-[#02251F]/40 to-[#050707]/85 border-b md:border-b-0 md:border-r border-[#C5A45A]/20"
                >
                  <div className="mb-5">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-gold-gradient leading-tight">
                      {SPEAKER_DATA.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#D5DCDA]/85 leading-snug">
                      {SPEAKER_DATA.role}
                    </p>
                  </div>

                  <div className="relative w-full max-w-[250px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#C5A45A]/45 shadow-emerald group">
                    <img
                      src={SPEAKER_DATA.image}
                      alt={SPEAKER_DATA.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(5,7,7,0.55) 0%, transparent 45%)",
                      }}
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {SPEAKER_DATA.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1 doom-chamfer bg-[#050707]/85 border border-[#00B894]/45 text-[10px] font-semibold text-[#00B894] uppercase tracking-[0.16em]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Speaker Session & Logistics Column */}
                <div className="md:col-span-8 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                  >
                    <div className="inline-flex items-center gap-2 text-[#00B894] text-[11px] uppercase tracking-[0.26em] font-semibold mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A45A]" />
                      <span>Keynote Discourse</span>
                    </div>

                    <h4 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white pb-4 mb-5 border-b border-[#C5A45A]/20">
                      {SPEAKER_DATA.sessionTitle}
                    </h4>

                    <p className="text-[#AEB7B5] text-sm sm:text-base leading-relaxed mb-7">
                      {SPEAKER_DATA.bio}
                    </p>
                  </motion.div>

                  {/* Staggered Logistics Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.18 }}
                      className="rounded-xl bg-[#050707]/75 border border-[#C5A45A]/25 p-5 space-y-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#063D32]/70 border border-[#00B894]/40 flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4 text-[#00B894]" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A45A]">
                            Session Timing
                          </p>
                          <p className="text-sm text-white font-medium">{SPEAKER_DATA.time}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#063D32]/70 border border-[#00B894]/40 flex items-center justify-center shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4 text-[#00B894]" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A45A]">
                            Venue
                          </p>
                          <p className="text-sm text-white font-medium leading-snug">
                            {SPEAKER_DATA.venue}
                          </p>
                        </div>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.28 }}
                      className="rounded-xl bg-[#050707]/75 border border-[#C5A45A]/25 p-5"
                    >
                      <div className="flex items-center gap-2 mb-3.5">
                        <Phone className="w-4 h-4 text-[#C5A45A]" />
                        <span className="text-[11px] font-semibold text-[#C5A45A] uppercase tracking-[0.2em]">
                          For Queries
                        </span>
                      </div>

                      <div className="space-y-2.5 text-xs sm:text-sm">
                        {SPEAKER_DATA.queries.map((person) => (
                          <a
                            key={person.phone}
                            href={`tel:${person.phone}`}
                            className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] hover:bg-[#063D32]/45 border border-white/5 hover:border-[#00B894]/40 transition-colors"
                          >
                            <span className="text-[#AEB7B5] font-medium">{person.name}</span>
                            <span className="text-white font-mono tracking-wide">
                              {person.phone}
                            </span>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </TiltPanel>
        );

      case "gallery": {
        const duplicated = [...GALLERY_IMAGES, ...GALLERY_IMAGES];
        return (
          <div className="relative overflow-hidden py-4">
            <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#050707] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#050707] to-transparent z-10 pointer-events-none" />

            <div className="flex w-max animate-marquee-slow hover:[animation-play-state:paused]">
              {duplicated.map((item, idx) => (
                <button
                  type="button"
                  key={`${item.src}-${idx}`}
                  onClick={() => setLightboxImage(item)}
                  className="group relative flex-none w-[260px] h-[180px] sm:w-[340px] sm:h-[225px] md:w-[400px] md:h-[260px] mx-3 rounded-2xl overflow-hidden doom-citadel-card border border-[#C5A45A]/30 hover:border-[#00B894]/75 transition-all duration-300 text-left focus:outline-none"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 opacity-60 group-hover:opacity-85 transition-opacity"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(5,7,7,0.85) 0%, transparent 55%)",
                    }}
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-white tracking-wide truncate">
                      {item.alt}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#050707]/75 border border-[#C5A45A]/45 flex items-center justify-center text-[#C5A45A] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      }

      case "about":
        return (
          <TiltPanel disabled={isMobile || reducedMotion} className="max-w-4xl mx-auto">
            <div className="doom-citadel-card rounded-2xl md:rounded-3xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative min-h-[240px] md:min-h-[320px] overflow-hidden group">
                  <img
                    src={ABOUT_TPC_DATA.image}
                    alt="TPC PCE Group"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(2,37,31,0.35) 0%, rgba(5,7,7,0.2) 100%)",
                    }}
                  />
                </div>

                <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#00B894] font-semibold mb-2">
                    Training & Placement Cell
                  </p>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-gold-gradient mb-4">
                    {ABOUT_TPC_DATA.title}
                  </h3>
                  <p className="text-[#AEB7B5] text-xs sm:text-sm md:text-base leading-relaxed">
                    {ABOUT_TPC_DATA.description}
                  </p>
                </div>
              </div>
            </div>
          </TiltPanel>
        );

      default:
        return null;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="schedule"
      className="relative py-20 md:py-28 overflow-hidden"
    >
      {/* Sovereign Doom Citadel Backdrop & Architectural Halo */}
      <div
        className="absolute inset-0 pointer-events-none opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at 50% 18%, rgba(6, 61, 50, 0.42) 0%, rgba(2, 37, 31, 0.16) 46%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-14 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full border border-[#C5A45A]/10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-24 left-1/2 -translate-x-1/2 w-[460px] h-[460px] rounded-full border border-[#00B894]/10 pointer-events-none"
      />

      <div className="container relative z-10 mx-auto px-4">
        {/* Section Heading */}
        <div className="schedule-reveal text-center mb-10 md:mb-12">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.34em] text-[#00B894] font-semibold mb-3">
            Sovereign Chronicle
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gold-gradient">
            Event Schedule
          </h2>
          <div
            ref={energyLineRef}
            className="energy-hairline max-w-xs mx-auto mt-5 origin-center"
          />
        </div>

        {/* Architectural Tab Switcher */}
        <div
          className="schedule-reveal flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 md:mb-14"
          role="tablist"
          aria-label="Event Schedule Sections"
        >
          {SCHEDULE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 sm:px-6 py-2.5 sm:py-3 doom-chamfer text-[11px] sm:text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-[#050707]"
                    : "text-[#AEB7B5] hover:text-white border border-[#C5A45A]/25 bg-[#02251F]/45 hover:border-[#C5A45A]/60"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="scheduleActiveTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 doom-chamfer bg-gradient-to-r from-[#C5A45A] via-[#DFC27D] to-[#C5A45A] shadow-[0_0_24px_rgba(197,164,90,0.35)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Tab Content */}
        <div className="schedule-reveal">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-[#050707]/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden doom-citadel-card p-2 sm:p-3"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#050707]/85 border border-[#C5A45A]/50 text-white flex items-center justify-center hover:bg-[#063D32]"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="w-full max-h-[78vh] object-contain rounded-xl"
              />
              <p className="text-center text-xs sm:text-sm text-[#D5DCDA] py-3">
                {lightboxImage.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
