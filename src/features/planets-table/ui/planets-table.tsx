import { useState } from "react";
import { usePlanets, formatPopulation, PAGINATION } from "../../../shared/lib";
import { Pagination } from "../../../shared/ui/components";
import type { Planet } from "../../../shared/types";

interface PlanetsTableProps {
  onPlanetClick?: (planet: Planet) => void;
}

export const PlanetsTable = ({ onPlanetClick }: PlanetsTableProps) => {
  const [currentPage, setCurrentPage] = useState<number>(
    PAGINATION.DEFAULT_PAGE
  );
  const { data: planetsData, isLoading, error } = usePlanets(currentPage);

  const currentPlanets = planetsData?.results || [];
  const totalPages = Math.ceil(
    (planetsData?.count || 0) / PAGINATION.ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (isLoading) {
    return (
      <div className="sw-loading">
        <div className="sw-loading-spinner"></div>
        <span>Loading planets from across the galaxy...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="sw-error">
        <h3>Error Loading Data</h3>
        <p>
          Unable to connect to the galactic database. Please try again later.
        </p>
      </div>
    );
  }

  if (!currentPlanets || currentPlanets.length === 0) {
    return (
      <div className="sw-error">
        <h3>No Planets Found</h3>
        <p>The galaxy appears to be empty. This is most unusual.</p>
      </div>
    );
  }

  return (
    <div className="sw-card">
      <h2 className="sw-title">Planets</h2>

      <div className="overflow-x-auto">
        <table className="sw-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Climate</th>
              <th>Terrain</th>
              <th>Population</th>
              <th>Residents</th>
            </tr>
          </thead>
          <tbody>
            {currentPlanets.map((planet) => (
              <tr
                key={planet.url}
                onClick={() => onPlanetClick?.(planet)}
                className={onPlanetClick ? "cursor-pointer" : ""}
              >
                <td>
                  <strong className="text-yellow-400">{planet.name}</strong>
                </td>
                <td>{planet.climate}</td>
                <td>{planet.terrain}</td>
                <td>{formatPopulation(planet.population)}</td>
                <td>
                  <span className="text-yellow-400">
                    {planet.residents.length} known
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={planetsData?.count || 0}
        itemsPerPage={PAGINATION.ITEMS_PER_PAGE}
        onPageChange={handlePageChange}
        showInfo={true}
        showFirstLast={false}
        maxVisiblePages={PAGINATION.DEFAULT_MAX_VISIBLE_PAGES}
      />
    </div>
  );
};
