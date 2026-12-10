import { SERVICES } from "../data/travelData";

interface ServicesSectionProps {
  onOpenAllServices: () => void;
}

export function ServicesSection({ onOpenAllServices }: ServicesSectionProps) {
  const leftServices = [SERVICES[0], SERVICES[1]];
  const rightServices = [SERVICES[2], SERVICES[3]];

  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Split Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C4842D]">
              Nos services
            </p>
            <h2
              className="mt-2.5 text-3xl sm:text-[2.5rem] font-semibold text-[#141414] leading-tight"
              style={{ textWrap: "balance" }}
            >
              Votre solution de voyage complète
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAllServices}
            className="self-start sm:self-auto inline-flex items-center justify-center rounded-full border border-[#74A843] px-6 py-2.5 text-xs sm:text-sm font-medium text-[#629437] hover:bg-[#74A843] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Voir tous les services
          </button>
        </div>

        {/* 3-Column Bento Grid: [01 + 02] — [Center Photo] — [03 + 04] */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Left Column: 01 & 02 */}
          <div className="flex flex-col gap-6">
            {leftServices.map((service) => (
              <div
                key={service.number}
                className="flex-1 rounded-2xl bg-[#F7F8F7] p-6 sm:p-8 flex flex-col justify-between min-h-[210px]"
              >
                <div className="flex justify-end">
                  <span className="text-xl sm:text-2xl font-medium text-[#6CA13B] tabular-nums">
                    {service.number}
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-[#141414]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7270]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Column: Scenic Ocean Cliff Photo */}
          <div className="overflow-hidden rounded-2xl bg-neutral-100 min-h-[260px] lg:min-h-[444px]">
            <img
              src="/assets/images/service_ocean.jpg"
              alt="Eaux turquoise limpides le long d'une côte rocheuse"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Column: 03 & 04 */}
          <div className="flex flex-col gap-6">
            {rightServices.map((service) => (
              <div
                key={service.number}
                className="flex-1 rounded-2xl bg-[#F7F8F7] p-6 sm:p-8 flex flex-col justify-between min-h-[210px]"
              >
                <div className="flex justify-end">
                  <span className="text-xl sm:text-2xl font-medium text-[#6CA13B] tabular-nums">
                    {service.number}
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-[#141414]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7270]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
