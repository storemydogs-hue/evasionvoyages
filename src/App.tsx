import { useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { CtaAndFooter } from "./components/CtaAndFooter";
import { DestinationsSection } from "./components/DestinationsSection";
import { FaqAndJournal } from "./components/FaqAndJournal";
import { LoadingScreen } from "./components/LoadingScreen";
import {
  ArticleModal,
  ConsultationModal,
  DestinationModal,
  InfoModal,
  PackageModal,
  ServicesOverviewModal,
} from "./components/Modals";
import { NavbarHero } from "./components/NavbarHero";
import { PackagesAndTestimonial } from "./components/PackagesAndTestimonial";
import { ServicesSection } from "./components/ServicesSection";
import type {
  DestinationSpot,
  JournalArticle,
  TravelPackage,
} from "./data/travelData";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(
    null
  );
  const [selectedDestination, setSelectedDestination] =
    useState<DestinationSpot | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(
    null
  );
  const [showAllServices, setShowAllServices] = useState(false);
  const [consultationState, setConsultationState] = useState<{
    open: boolean;
    defaultDestination: string;
  }>({ open: false, defaultDestination: "" });
  const [infoModal, setInfoModal] = useState<{
    title: string;
    content: string;
  } | null>(null);

  const openConsultation = (defaultDestination = "") => {
    setSelectedPackage(null);
    setSelectedDestination(null);
    setSelectedArticle(null);
    setShowAllServices(false);
    setConsultationState({ open: true, defaultDestination });
  };

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      {isLoading && (
        <LoadingScreen
          durationMs={6000}
          onComplete={() => setIsLoading(false)}
        />
      )}

      <NavbarHero onOpenConsultation={openConsultation} />

      <main>
        <AboutSection />

        <PackagesAndTestimonial onSelectPackage={setSelectedPackage} />

        <ServicesSection onOpenAllServices={() => setShowAllServices(true)} />

        <DestinationsSection onSelectDestination={setSelectedDestination} />

        <FaqAndJournal
          onOpenConsultation={() => openConsultation()}
          onSelectArticle={setSelectedArticle}
        />
      </main>

      <CtaAndFooter
        onOpenConsultation={openConsultation}
        onOpenInfoModal={(title, content) => setInfoModal({ title, content })}
      />

      {selectedPackage && (
        <PackageModal
          pkg={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onBookPackage={(dest) => openConsultation(dest)}
        />
      )}

      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onPlanDestination={(dest) => openConsultation(dest)}
        />
      )}

      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onPlanDestination={(dest) => openConsultation(dest)}
        />
      )}

      {showAllServices && (
        <ServicesOverviewModal
          onClose={() => setShowAllServices(false)}
          onOpenConsultation={() => openConsultation()}
        />
      )}

      {consultationState.open && (
        <ConsultationModal
          defaultDestination={consultationState.defaultDestination}
          onClose={() =>
            setConsultationState({ open: false, defaultDestination: "" })
          }
        />
      )}

      {infoModal && (
        <InfoModal
          title={infoModal.title}
          content={infoModal.content}
          onClose={() => setInfoModal(null)}
        />
      )}
    </div>
  );
}
