import { Menu, X } from "lucide-react";
import { useState } from "react";
import { HERO_AVATARS } from "../data/travelData";
import { BrandLogo } from "./BrandLogo";

interface NavbarHeroProps {
  onOpenConsultation: (defaultDestination?: string) => void;
}

const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Forfaits", href: "#forfaits" },
  { label: "Services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Journal", href: "#journal" },
];

export function NavbarHero({ onOpenConsultation }: NavbarHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section
      id="accueil"
      className="relative min-h-[680px] lg:min-h-[780px] w-full overflow-hidden bg-[#162432] flex flex-col justify-between"
    >
      {/* Background image with fallback gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#1b334b] via-[#263f52] to-[#1a252c]"
      />
      <img
        src="/src/assets/images/hero_japan_pagoda_dusk_1796840351657.jpg"
        alt="Pagode japonaise et torii face à la baie au crépuscule, entourés de cerisiers et d'érables"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Measured readability scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/60"
      />

      {/* Top Bar Contract: [Brand title] — [5 nav links] — [1 primary action] */}
      <header className="relative z-20 mx-auto w-full max-w-[1200px] px-6 pt-6 pb-4">
        <div className="flex items-center justify-between gap-8">
          <BrandLogo variant="light" />

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-white/90"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-white underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/75 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm hover:bg-white hover:text-[#141414] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Réserver une consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm hover:bg-white/20 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 rounded-2xl border border-white/15 bg-[#0f1720]/95 p-5 backdrop-blur-md">
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-base font-medium text-white/90 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="mt-2 w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                Réserver une consultation
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pt-10 pb-12 lg:pt-16 lg:pb-16 flex-1 flex flex-col justify-between">
        <div className="max-w-2xl my-auto py-8">
          <h1
            className="text-white font-bold leading-[1.08] tracking-tight"
            style={{
              fontSize: "clamp(2.35rem, 4.4vw, 3.85rem)",
              textWrap: "balance",
            }}
          >
            Vivez la meilleure expérience de voyage dès maintenant
          </h1>
          <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-white/90">
            Découvrez de nouveaux lieux, imprégnez-vous de nouvelles cultures et
            explorez le monde d&apos;une manière plus intelligente et plus
            authentique.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#141414] shadow-sm hover:bg-neutral-100 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Planifiez votre voyage
            </button>
          </div>
        </div>

        {/* Hero Footer Bar: Satisfied Travelers & Social Icons */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-medium text-white/95 tabular-nums">
              2 500+ Voyageurs satisfaits
            </p>
            <div className="mt-2.5 flex items-center -space-x-2.5">
              {HERO_AVATARS.map((avatar, idx) => (
                <img
                  key={avatar}
                  src={avatar}
                  alt={`Voyageur satisfait ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-full border-2 border-white object-cover bg-neutral-700"
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium tracking-wide uppercase text-white/90">
              Suivez-nous
            </span>
            <div className="flex items-center gap-2">
              <a
                href="#journal"
                aria-label="Facebook Évasion Voyages"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141414] text-xs font-bold hover:bg-[#74A843] hover:text-white transition-colors"
              >
                f
              </a>
              <a
                href="#destinations"
                aria-label="X Évasion Voyages"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141414] text-xs font-bold hover:bg-[#74A843] hover:text-white transition-colors"
              >
                𝕏
              </a>
              <a
                href="#apropos"
                aria-label="LinkedIn Évasion Voyages"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#141414] text-xs font-bold hover:bg-[#74A843] hover:text-white transition-colors"
              >
                in
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
