import { useState } from "react";
import { PlanetsTable } from "../../../features/planets-table";
import { Header, Footer, ResidentsModal } from "../../../shared/ui/components";
import type { Planet } from "../../../shared/types";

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
    <div>
      <Header />

      <main className="min-h-screen py-12">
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
