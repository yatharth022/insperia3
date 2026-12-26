import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, REGISTER_URL } from "@/data/eventData";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inspiria");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = ["inspiria", "schedule", "testimonials"];
      const scrollMarker = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#050707]/85 backdrop-blur-xl border-b border-[#C5A45A]/20 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          : "bg-transparent py-4 md:py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Branding */}
        <a
          href="#inspiria"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="INSPIRIA 6.0 Home"
        >
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-white transition-colors duration-300 group-hover:text-[#F2E2B6]">
              INSPIRIA <span className="text-[#C5A45A]">6.0</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-[#00B894] mt-0.5">
              Emerald Multiverse
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300 rounded-full ${
                  isActive
                    ? "text-[#F2E2B6] bg-[#063D32]/55 border border-[#C5A45A]/30"
                    : "text-[#AEB7B5] hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C5A45A] via-[#DFC27D] to-[#C5A45A] text-[#050707] font-bold text-xs uppercase tracking-[0.2em] shadow-[0_0_24px_rgba(197,164,90,0.3)] hover:shadow-[0_0_32px_rgba(0,184,148,0.45)] transition-all duration-300 hover:scale-[1.03]"
          >
            <span>Register</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C5A45A]/35 bg-[#02251F]/70 text-[#F2E2B6] backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden mx-4 mt-3 rounded-2xl royal-surface p-5"
          >
            <div className="flex flex-col gap-2 text-center">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`py-3 rounded-xl text-xs uppercase tracking-[0.22em] font-medium transition-colors ${
                      isActive
                        ? "bg-[#063D32]/65 text-[#F2E2B6] border border-[#C5A45A]/35"
                        : "text-[#AEB7B5] hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#C5A45A] to-[#DFC27D] text-[#050707] font-bold text-xs uppercase tracking-[0.2em]"
              >
                <span>Register</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
