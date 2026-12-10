import { BrandLogo } from "./BrandLogo";

interface CtaAndFooterProps {
  onOpenConsultation: (defaultDestination?: string) => void;
  onOpenInfoModal: (title: string, content: string) => void;
}

export function CtaAndFooter({
  onOpenConsultation,
  onOpenInfoModal,
}: CtaAndFooterProps) {
  return (
    <>
      {/* Full-bleed Santorini CTA Banner */}
      <section className="relative overflow-hidden bg-[#18242e] py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#2b3c4b] via-[#34495a] to-[#1a222b]"
        />
        <img
          src="/src/assets/images/cta_santorini_sunset_1796840358699.jpg"
          alt="Coucher de soleil doré sur le village blanc d'Oia à Santorin"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70"
        />

        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-white/90">
            Explorez aujourd&apos;hui
          </p>
          <h2
            className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-white leading-tight"
            style={{ textWrap: "balance" }}
          >
            Faites de chaque voyage une histoire mémorable
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed max-w-xl mx-auto">
            Nous sommes là pour transformer vos rêves d&apos;évasion en
            expériences réelles remplies d&apos;aventure, de découverte et de
            moments inoubliables.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center justify-center rounded-full bg-[#74A843] px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#629136] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Partons en voyage
            </button>
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer id="contact" className="bg-[#080808] text-white pt-16 pb-10">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Brand & Contact */}
            <div className="md:col-span-5">
              <BrandLogo variant="light" />
              <p className="mt-5 text-xl sm:text-2xl font-medium leading-snug text-white max-w-xs">
                Voyagez en toute confiance, voyagez avec Évasion Voyages.
              </p>
              <div className="mt-6 space-y-1.5 text-sm text-white/80 tabular-nums">
                <div>
                  <a
                    href="tel:+33142685500"
                    className="hover:text-white transition-colors"
                  >
                    +33 1 42 68 55 00
                  </a>
                </div>
                <div>
                  <a
                    href="mailto:bonjour@evasion-voyages.fr"
                    className="hover:text-white transition-colors"
                  >
                    bonjour@evasion-voyages.fr
                  </a>
                </div>
              </div>
            </div>

            {/* Right 3 Columns */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-white">Entreprise</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                  <li>
                    <a href="#apropos" className="hover:text-white transition-colors">
                      À propos
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition-colors">
                      Notre équipe
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfoModal(
                          "Carrières chez Évasion Voyages",
                          "Vous êtes passionné(e) par la création d'itinéraires sur mesure et la découverte culturelle ? Envoyez votre candidature à bonjour@evasion-voyages.fr pour rejoindre nos conseillers spécialistes à Paris ou en télétravail."
                        )
                      }
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Carrières
                    </button>
                  </li>
                  <li>
                    <a href="#journal" className="hover:text-white transition-colors">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="#forfaits" className="hover:text-white transition-colors">
                      Témoignages
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">Support</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation()}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Contactez-nous
                    </button>
                  </li>
                  <li>
                    <a href="#faq" className="hover:text-white transition-colors">
                      Comment réserver
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfoModal(
                          "Conditions générales de vente",
                          "Chaque forfait Évasion Voyages est régi par un contrat transparent détaillant les prestations aériennes, hébergements, assurances incluses et modalités d'ajustement jusqu'à 21 jours avant votre départ."
                        )
                      }
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Conditions générales
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfoModal(
                          "Politique de confidentialité",
                          "Vos données personnelles sont utilisées exclusivement pour préparer votre projet de voyage et effectuer vos réservations auprès de nos partenaires hôteliers et aériens agréés, conformément au RGPD."
                        )
                      }
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Politique de confidentialité
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInfoModal(
                          "Politique de remboursement",
                          "En cas d'annulation couverte ou de report anticipé, notre équipe gère directement les demandes de remboursement ou d'avoir auprès des compagnies aériennes et établissements sous 7 jours ouvrés."
                        )
                      }
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Politique de remboursement
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Destinations
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation("Asie (Bali, Japon, Maldives)")}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Asie
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation("Europe (Paris, Rome, Santorin)")}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Europe
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation("Moyen-Orient (Dubaï, Égypte)")}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Moyen-Orient
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenConsultation("Australie (Sydney & Côte Est)")}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      Australie
                    </button>
                  </li>
                  <li>
                    <a
                      href="#destinations"
                      className="hover:text-white transition-colors"
                    >
                      Destinations populaires
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>Copyright © 2026 Évasion Voyages. Tous droits réservés.</p>

            <div className="flex items-center gap-2.5">
              <a
                href="#accueil"
                aria-label="Facebook Évasion Voyages"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white text-xs font-bold hover:bg-[#74A843] transition-colors"
              >
                f
              </a>
              <a
                href="#destinations"
                aria-label="X Évasion Voyages"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white text-xs font-bold hover:bg-[#74A843] transition-colors"
              >
                𝕏
              </a>
              <a
                href="#apropos"
                aria-label="LinkedIn Évasion Voyages"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white text-xs font-bold hover:bg-[#74A843] transition-colors"
              >
                in
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
