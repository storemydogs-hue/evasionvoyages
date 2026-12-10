interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#141414]";
  const accentColor = variant === "light" ? "text-white/90" : "text-[#74A843]";

  return (
    <a
      href="#accueil"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#74A843] rounded-md ${textColor}`}
      aria-label="Évasion Voyages — Accueil"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${accentColor}`}
        aria-hidden="true"
      >
        <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeWidth="2" />
        <path
          d="M6.5 19.5C11 16.2 18.5 14.5 26 15.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M11 24.5C14.5 21 18.5 16.5 21.5 9.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M21 8.5L24.5 7.5L23.5 11"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-lg sm:text-xl font-bold tracking-tight uppercase whitespace-nowrap shrink-0">
        ÉVASION VOYAGES
      </span>
    </a>
  );
}
