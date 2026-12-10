import { ChevronLeft, ChevronRight, Signpost, Star } from "lucide-react";
import { useState } from "react";
import {
  TESTIMONIALS,
  TRAVEL_PACKAGES,
  type TravelPackage,
} from "../data/travelData";

interface PackagesAndTestimonialProps {
  onSelectPackage: (pkg: TravelPackage) => void;
}

export function PackagesAndTestimonial({
  onSelectPackage,
}: PackagesAndTestimonialProps) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const handlePrev = () => {
    setTestimonialIdx((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setTestimonialIdx((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="forfaits" className="bg-[#F8F9F8] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C4842D]">
            Meilleurs forfaits
          </p>
          <h2
            className="mt-2.5 text-3xl sm:text-[2.5rem] font-semibold text-[#141414] leading-tight"
            style={{ textWrap: "balance" }}
          >
            Explorez des expériences sélectionnées
          </h2>
          <p className="mt-3.5 text-base text-[#6B7270] leading-relaxed">
            Trouvez le programme de voyage idéal conçu pour le confort,
            l&apos;aventure et des souvenirs inoubliables.
          </p>
        </div>

        {/* 6 Package Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAVEL_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-black/[0.05] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-neutral-100">
                  <img
                    src={pkg.image}
                    alt={`${pkg.title} — ${pkg.location}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#5F6662]">
                  <Signpost
                    className="h-4 w-4 text-[#C4842D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{pkg.location}</span>
                </div>

                <h3 className="mt-2 text-lg sm:text-xl font-semibold text-[#141414]">
                  {pkg.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#6B7270]">
                  {pkg.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className="mt-6 w-full rounded-full border border-[#74A843] py-2.5 px-4 text-xs sm:text-sm font-medium text-[#629437] hover:bg-[#74A843] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Voir les détails
              </button>
            </article>
          ))}
        </div>

        {/* Testimonial Card */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-black/[0.05]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-5 overflow-hidden rounded-2xl bg-neutral-100">
              <img
                src={currentTestimonial.image}
                alt={`Témoignage de ${currentTestimonial.name}`}
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="md:col-span-7 flex flex-col justify-center">
              {/* Green double quote icon */}
              <svg
                width="36"
                height="28"
                viewBox="0 0 36 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#74A843]"
                aria-hidden="true"
              >
                <path
                  d="M0 16.8C0 9.6 4.2 3.8 11.4 0L14.2 3.8C9.8 6.4 7.6 9.8 7.2 13.6H13.8V28H0V16.8ZM21.2 16.8C21.2 9.6 25.4 3.8 32.6 0L35.4 3.8C31 6.4 28.8 9.8 28.4 13.6H35V28H21.2V16.8Z"
                  fill="currentColor"
                />
              </svg>

              <blockquote className="mt-5 text-xl sm:text-2xl lg:text-[1.65rem] font-medium leading-[1.38] text-[#141414]">
                {currentTestimonial.quote}
              </blockquote>

              <div className="mt-6 flex items-center gap-2 text-sm">
                <span className="font-semibold text-[#141414]">
                  {currentTestimonial.name}
                </span>
                <span aria-hidden="true" className="text-[#6B7270]">
                  ·
                </span>
                <span className="text-[#6B7270]">
                  {currentTestimonial.role}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#E59819]"
                    aria-label="Note 5 sur 5"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#6B7270] tabular-nums">
                    {currentTestimonial.rating}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Témoignage précédent"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#141414] hover:border-[#74A843] hover:text-[#74A843] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Témoignage suivant"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#141414] hover:border-[#74A843] hover:text-[#74A843] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
