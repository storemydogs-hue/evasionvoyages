import { ABOUT_STATS } from "../data/travelData";

export function AboutSection() {
  return (
    <section id="apropos" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column Kicker */}
          <div className="lg:col-span-3">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C4842D]">
              Qui sommes-nous
            </p>
          </div>

          {/* Right Column Lead + Metrics */}
          <div className="lg:col-span-9">
            <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-[1.38] text-[#141414]">
              Évasion Voyages est une agence de voyages de confiance, spécialisée
              dans la création d&apos;expériences de voyage fluides et
              mémorables.{" "}
              <span className="text-[#6B7270]">
                Forts d&apos;un engagement indéfectible envers la qualité, nous
                concevons des voyages personnalisés qui répondent à vos besoins,{" "}
              </span>
              qu&apos;il s&apos;agisse de loisirs, d&apos;affaires ou
              d&apos;occasions spéciales.
            </p>

            {/* 4-Column KPI Strip */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#141414] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm text-[#6B7270]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Asymmetric 2-Photo Gallery */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 overflow-hidden rounded-2xl bg-neutral-100">
            <img
              src="/assets/images/about_fuji.jpg"
              alt="Mont Fuji et pagode Chureito entourés de cerisiers en fleurs au Japon"
              referrerPolicy="no-referrer"
              className="h-[260px] sm:h-[360px] lg:h-[400px] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-4 overflow-hidden rounded-2xl bg-neutral-100">
            <img
              src="/assets/images/about_colosseum.jpg"
              alt="Le Colisée de Rome baigné de soleil sous un ciel bleu d'été"
              referrerPolicy="no-referrer"
              className="h-[260px] sm:h-[360px] lg:h-[400px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
