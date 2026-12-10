import { DESTINATIONS, type DestinationSpot } from "../data/travelData";

interface DestinationsSectionProps {
  onSelectDestination: (destination: DestinationSpot) => void;
}

export function DestinationsSection({
  onSelectDestination,
}: DestinationsSectionProps) {
  const [pyramids, cairo, kyoto, paris, padar, santorini] = DESTINATIONS;

  const renderTile = (
    spot: DestinationSpot,
    heightClass: string,
    extraClass = ""
  ) => (
    <button
      key={spot.id}
      type="button"
      onClick={() => onSelectDestination(spot)}
      className={`group relative w-full overflow-hidden rounded-2xl bg-neutral-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#74A843] ${heightClass} ${extraClass}`}
      aria-label={`Découvrir ${spot.name}, ${spot.country}`}
    >
      <img
        src={spot.image}
        alt={`${spot.name}, ${spot.country}`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
      />
      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-all duration-200">
        <p className="text-sm font-semibold text-white">{spot.name}</p>
        <p className="text-xs text-white/85">{spot.country}</p>
      </div>
    </button>
  );

  return (
    <section id="destinations" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#C4842D]">
            Explorer les destinations
          </p>
          <h2
            className="mt-2.5 text-3xl sm:text-[2.5rem] font-semibold text-[#141414] leading-tight"
            style={{ textWrap: "balance" }}
          >
            Trouvez votre destination idéale
          </h2>
        </div>

        {/* 3-Column Asymmetric Destination Photo Collage */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Pyramids + Cairo */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {renderTile(pyramids, "h-[210px] lg:h-[220px]")}
            {renderTile(cairo, "h-[210px] lg:h-[220px]")}
          </div>

          {/* Center Column: Kyoto Golden Pavilion Hero */}
          <div className="lg:col-span-6">
            {renderTile(kyoto, "h-[300px] sm:h-[380px] lg:h-[460px]")}
          </div>

          {/* Right Column: Paris + (Padar & Santorini) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {renderTile(paris, "h-[210px] lg:h-[220px]")}
            <div className="grid grid-cols-2 gap-4">
              {renderTile(padar, "h-[200px] lg:h-[220px]")}
              {renderTile(santorini, "h-[200px] lg:h-[220px]")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
