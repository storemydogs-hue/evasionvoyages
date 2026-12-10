import { Check, MapPin, X } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  SERVICES,
  type DestinationSpot,
  type JournalArticle,
  type TravelPackage,
} from "../data/travelData";

interface BaseModalProps {
  onClose: () => void;
  title: string;
  children: ReactNode;
}

function ModalShell({ onClose, title, children }: BaseModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-[#141414] hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

interface PackageModalProps {
  pkg: TravelPackage;
  onClose: () => void;
  onBookPackage: (destinationLabel: string) => void;
}

export function PackageModal({
  pkg,
  onClose,
  onBookPackage,
}: PackageModalProps) {
  return (
    <ModalShell onClose={onClose} title={pkg.title}>
      <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={pkg.image}
          alt={pkg.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-medium text-[#C4842D]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pkg.location}</span>
          </p>
          <h3 className="mt-1 text-2xl font-semibold text-[#141414]">
            {pkg.title}
          </h3>
        </div>
        <div className="text-right">
          <p className="text-xs text-[#6B7270]">À partir de</p>
          <p className="text-2xl font-semibold text-[#141414] tabular-nums">
            {pkg.price}
          </p>
          <p className="text-xs text-[#6B7270]">{pkg.duration}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[#6B7270]">
        {pkg.description}
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-neutral-200 pt-5">
        <div>
          <h4 className="text-sm font-semibold text-[#141414]">
            Temps forts du séjour
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-[#6B7270]">
            {pkg.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#74A843]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#141414]">
            Prestations incluses
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-[#6B7270]">
            {pkg.includes.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#74A843]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 flex flex-col sm:flex-row items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto rounded-full border border-neutral-200 px-6 py-2.5 text-sm font-medium text-[#141414] hover:bg-neutral-50 transition-colors cursor-pointer"
        >
          Fermer
        </button>
        <button
          type="button"
          onClick={() => onBookPackage(`${pkg.title} (${pkg.location})`)}
          className="w-full sm:w-auto rounded-full bg-[#74A843] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#629136] transition-colors cursor-pointer"
        >
          Demander un devis personnalisé
        </button>
      </div>
    </ModalShell>
  );
}

interface DestinationModalProps {
  destination: DestinationSpot;
  onClose: () => void;
  onPlanDestination: (destinationLabel: string) => void;
}

export function DestinationModal({
  destination,
  onClose,
  onPlanDestination,
}: DestinationModalProps) {
  return (
    <ModalShell onClose={onClose} title={destination.name}>
      <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-5">
        <div className="flex items-center gap-2 text-xs text-[#6B7270]">
          <span className="font-semibold text-[#C4842D]">
            {destination.country}
          </span>
          <span aria-hidden="true">·</span>
          <span>{destination.region}</span>
          <span aria-hidden="true">·</span>
          <span>Saison idéale : {destination.bestSeason}</span>
        </div>

        <h3 className="mt-1.5 text-2xl font-semibold text-[#141414]">
          {destination.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#5F6662]">
          {destination.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#6B7270]">
          {destination.description}
        </p>
      </div>

      <div className="mt-7 flex flex-col sm:flex-row items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto rounded-full border border-neutral-200 px-6 py-2.5 text-sm font-medium text-[#141414] hover:bg-neutral-50 transition-colors cursor-pointer"
        >
          Fermer
        </button>
        <button
          type="button"
          onClick={() =>
            onPlanDestination(`${destination.name}, ${destination.country}`)
          }
          className="w-full sm:w-auto rounded-full bg-[#74A843] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#629136] transition-colors cursor-pointer"
        >
          Planifier ce voyage
        </button>
      </div>
    </ModalShell>
  );
}

interface ArticleModalProps {
  article: JournalArticle;
  onClose: () => void;
  onPlanDestination: (destinationLabel: string) => void;
}

export function ArticleModal({
  article,
  onClose,
  onPlanDestination,
}: ArticleModalProps) {
  return (
    <ModalShell onClose={onClose} title={article.title}>
      <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={article.image}
          alt={article.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#6B7270]">
        <span className="font-semibold text-[#C4842D]">
          {article.destination}
        </span>
        <span aria-hidden="true">·</span>
        <span>{article.author}</span>
        <span aria-hidden="true">·</span>
        <span>{article.date}</span>
        <span aria-hidden="true">·</span>
        <span>{article.readTime}</span>
      </div>

      <h3 className="mt-2 text-2xl font-semibold text-[#141414] leading-snug">
        {article.title}
      </h3>

      <div className="mt-4 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#5F6662]">
        {article.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      <div className="mt-7 flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-neutral-200 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto rounded-full border border-neutral-200 px-6 py-2.5 text-sm font-medium text-[#141414] hover:bg-neutral-50 transition-colors cursor-pointer"
        >
          Retour au journal
        </button>
        <button
          type="button"
          onClick={() => onPlanDestination(article.destination)}
          className="w-full sm:w-auto rounded-full bg-[#74A843] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#629136] transition-colors cursor-pointer"
        >
          Explorer cette destination
        </button>
      </div>
    </ModalShell>
  );
}

interface ServicesOverviewModalProps {
  onClose: () => void;
  onOpenConsultation: () => void;
}

export function ServicesOverviewModal({
  onClose,
  onOpenConsultation,
}: ServicesOverviewModalProps) {
  return (
    <ModalShell onClose={onClose} title="Tous nos services">
      <p className="text-xs font-semibold uppercase tracking-wider text-[#C4842D]">
        Accompagnement intégral
      </p>
      <h3 className="mt-1.5 text-2xl font-semibold text-[#141414]">
        Votre solution de voyage complète
      </h3>
      <p className="mt-2 text-sm text-[#6B7270]">
        De la première idée jusqu&apos;à votre retour, Évasion Voyages orchestre
        chaque étape avec rigueur et attention.
      </p>

      <div className="mt-6 space-y-4">
        {SERVICES.map((service) => (
          <div
            key={service.number}
            className="rounded-xl bg-[#F7F8F7] p-4 sm:p-5"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h4 className="text-base font-semibold text-[#141414]">
                {service.title}
              </h4>
              <span className="text-sm font-semibold text-[#6CA13B] tabular-nums">
                {service.number}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B7270]">
              {service.extendedDetails}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-7 flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-neutral-200 px-6 py-2.5 text-sm font-medium text-[#141414] hover:bg-neutral-50 transition-colors cursor-pointer"
        >
          Fermer
        </button>
        <button
          type="button"
          onClick={onOpenConsultation}
          className="rounded-full bg-[#74A843] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#629136] transition-colors cursor-pointer"
        >
          Réserver une consultation
        </button>
      </div>
    </ModalShell>
  );
}

interface ConsultationModalProps {
  defaultDestination?: string;
  onClose: () => void;
}

export function ConsultationModal({
  defaultDestination = "",
  onClose,
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState(defaultDestination);
  const [travelers, setTravelers] = useState("2 voyageurs");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError("Veuillez saisir votre nom complet.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Veuillez saisir une adresse e-mail valide.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <ModalShell onClose={onClose} title="Planifiez votre voyage">
      {submitted ? (
        <div className="py-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#74A843]/15 text-[#629437]">
            <Check className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-2xl font-semibold text-[#141414]">
            Demande envoyée avec succès
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#6B7270] max-w-md mx-auto">
            Merci {fullName}. Un conseiller spécialiste d&apos;Évasion Voyages
            vous contactera sous 24 heures à l&apos;adresse{" "}
            <span className="font-medium text-[#141414]">{email}</span> pour
            façonner votre itinéraire
            {destination ? ` vers ${destination}` : ""}.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-7 rounded-full bg-[#74A843] px-8 py-3 text-sm font-semibold text-white hover:bg-[#629136] transition-colors cursor-pointer"
          >
            Retour au site
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C4842D]">
            Consultation personnalisée
          </p>
          <h3 className="mt-1.5 text-2xl font-semibold text-[#141414]">
            Planifiez votre voyage sur mesure
          </h3>
          <p className="mt-2 text-sm text-[#6B7270]">
            Partagez vos envies de voyage : nos experts préparent votre
            proposition personnalisée sans engagement.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-medium text-[#141414]"
                >
                  Nom complet *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Camille Martin"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#74A843] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="consult-email"
                  className="block text-xs font-medium text-[#141414]"
                >
                  Adresse e-mail *
                </label>
                <input
                  id="consult-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camille@exemple.fr"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#74A843] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-xs font-medium text-[#141414]"
                >
                  Téléphone
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+33 6 12 34 56 78"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#74A843] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="consult-travelers"
                  className="block text-xs font-medium text-[#141414]"
                >
                  Nombre de voyageurs
                </label>
                <select
                  id="consult-travelers"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#74A843] focus:outline-none"
                >
                  <option value="1 voyageur">1 voyageur</option>
                  <option value="2 voyageurs">2 voyageurs</option>
                  <option value="3 à 4 voyageurs">3 à 4 voyageurs</option>
                  <option value="Groupe (5+ voyageurs)">
                    Groupe (5+ voyageurs)
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="consult-destination"
                className="block text-xs font-medium text-[#141414]"
              >
                Destination ou forfait souhaité
              </label>
              <input
                id="consult-destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Ex. : Japon, Bali, Maldives, Santorin..."
                className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#74A843] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="consult-notes"
                className="block text-xs font-medium text-[#141414]"
              >
                Précisions sur votre projet (période, durée, envies)
              </label>
              <textarea
                id="consult-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Décrivez votre voyage idéal..."
                className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#74A843] focus:outline-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-neutral-200 px-6 py-2.5 text-sm font-medium text-[#141414] hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="rounded-full bg-[#74A843] px-7 py-2.5 text-sm font-semibold text-white hover:bg-[#629136] transition-colors cursor-pointer"
              >
                Envoyer ma demande
              </button>
            </div>
          </form>
        </>
      )}
    </ModalShell>
  );
}

interface InfoModalProps {
  title: string;
  content: string;
  onClose: () => void;
}

export function InfoModal({ title, content, onClose }: InfoModalProps) {
  return (
    <ModalShell onClose={onClose} title={title}>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#C4842D]">
        Évasion Voyages
      </p>
      <h3 className="mt-1.5 text-2xl font-semibold text-[#141414]">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-[#6B7270]">{content}</p>
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-[#141414] px-6 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          Fermer
        </button>
      </div>
    </ModalShell>
  );
}
