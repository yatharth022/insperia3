import { useEffect, useState } from "react";
import { ArrowUp, Instagram, Facebook, Linkedin, Phone, Mail } from "lucide-react";
import { FOOTER_LINKS } from "@/data/eventData";

function scrollToTop() {
  if (window.__lenis) {
    window.__lenis.scrollTo(0);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer
      id="contact"
      className="relative bg-gradient-to-b from-[#050707] via-[#02251F]/55 to-[#050707] border-t border-[#C5A45A]/25 pt-14 pb-10 text-[#AEB7B5]"
    >
      <div className="energy-hairline absolute top-0 left-0 right-0" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-10 lg:gap-12">
          {/* Logo Column */}
          <div className="flex flex-col items-center lg:items-start shrink-0">
            <a
              href={FOOTER_LINKS.tpcHome}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-block"
            >
              <img
                src={FOOTER_LINKS.logo}
                alt="TPC PCE Logo"
                className="w-40 sm:w-52 lg:w-56 h-auto object-contain drop-shadow-[0_0_20px_rgba(0,184,148,0.18)] transition-transform duration-300 group-hover:scale-105"
              />
            </a>
            <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-[#C5A45A]">
              INSPIRIA 6.0 • TPC-PCE
            </p>
          </div>

          {/* Preserved 4-Column Footer Grid */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
            {/* Links */}
            <div>
              <h3 className="font-display text-lg font-bold text-white pb-2 mb-4 border-b border-[#C5A45A]/35 inline-block">
                Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#AEB7B5] hover:text-[#00B894] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Team */}
            <div>
              <h3 className="font-display text-lg font-bold text-white pb-2 mb-4 border-b border-[#C5A45A]/35 inline-block">
                Team
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.team.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#AEB7B5] hover:text-[#00B894] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Other services */}
            <div>
              <h3 className="font-display text-lg font-bold text-white pb-2 mb-4 border-b border-[#C5A45A]/35 inline-block">
                Other services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.otherServices.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#AEB7B5] hover:text-[#00B894] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display text-lg font-bold text-white pb-2 mb-4 border-b border-[#C5A45A]/35 inline-block">
                Contact
              </h3>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.contact.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-2 text-[#AEB7B5] hover:text-white transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A45A]" />
                      <span>{phone}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${FOOTER_LINKS.contact.email}`}
                    className="inline-flex items-center gap-2 text-[#AEB7B5] hover:text-white transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#C5A45A] shrink-0" />
                    <span>{FOOTER_LINKS.contact.email}</span>
                  </a>
                </li>
              </ul>

              <div className="mt-5 flex items-center justify-center sm:justify-start gap-3">
                <a
                  href={FOOTER_LINKS.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-[#063D32]/50 border border-[#C5A45A]/30 flex items-center justify-center text-[#D5DCDA] hover:text-[#00B894] hover:border-[#00B894] transition-all hover:-translate-y-0.5"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={FOOTER_LINKS.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-[#063D32]/50 border border-[#C5A45A]/30 flex items-center justify-center text-[#D5DCDA] hover:text-[#00B894] hover:border-[#00B894] transition-all hover:-translate-y-0.5"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={FOOTER_LINKS.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-[#063D32]/50 border border-[#C5A45A]/30 flex items-center justify-center text-[#D5DCDA] hover:text-[#00B894] hover:border-[#00B894] transition-all hover:-translate-y-0.5"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                {/* Mobile inline scroll-to-top */}
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Scroll to top"
                  className="sm:hidden w-9 h-9 rounded-full bg-[#00B894] text-[#050707] flex items-center justify-center shadow-emerald"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#AEB7B5]/70">
          <span>INSPIRIA 6.0 — Beyond The Imaginable</span>
          <span>Training and Placement Committee, Pillai College of Engineering</span>
        </div>
      </div>

      {/* Desktop floating scroll-to-top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`hidden sm:flex fixed bottom-7 right-7 z-40 w-11 h-11 rounded-full bg-[#02251F]/90 border border-[#C5A45A]/55 text-[#F2E2B6] items-center justify-center shadow-[0_0_25px_rgba(0,184,148,0.28)] hover:bg-[#063D32] hover:-translate-y-1 transition-all duration-300 ${
          showScroll ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
};
