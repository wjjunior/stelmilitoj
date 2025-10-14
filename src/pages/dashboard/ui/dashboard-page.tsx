import { useState } from "react";
import { PlanetsTable, ResidentsModal } from "@/features/dashboard";
import { Header, Footer } from "@/shared/ui/components";
import type { Planet } from "@/shared/types";

export const DashboardPage = () => {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePlanetClick = (planet: Planet) => {
    setSelectedPlanet(planet);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPlanet(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-4 sm:py-8 lg:py-12">
        <div className="sw-container">
          <PlanetsTable onPlanetClick={handlePlanetClick} />
        </div>
      </main>

      <Footer />

      <ResidentsModal
        planet={selectedPlanet}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};
