import { useMemo } from "react";
import { PlanetsTable, ResidentsModal } from "@/features/dashboard";
import { Header, Footer } from "@/shared/ui/components";
import { useURLState } from "@/shared/lib/hooks/use-url-state";
import { useAllPlanets } from "@/shared/lib/react-query";
import type { Planet } from "@/shared/types";

export const DashboardPage = () => {
  const { updateURLState, getValue } = useURLState();
  const { data: allPlanets = [] } = useAllPlanets();

  const selectedPlanet = useMemo(() => {
    const planetUrl = getValue("modal.planetUrl") as string;
    if (!planetUrl) return null;
    return allPlanets.find((planet) => planet.url === planetUrl) || null;
  }, [getValue, allPlanets]);

  const isModalOpen = Boolean(getValue("modal.planetUrl"));

  const handlePlanetClick = (planet: Planet) => {
    updateURLState({
      modal: {
        planetUrl: planet.url,
        page: 1,
      },
    });
  };

  const handleCloseModal = () => {
    updateURLState({
      modal: {
        planetUrl: undefined,
        page: undefined,
      },
    });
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
