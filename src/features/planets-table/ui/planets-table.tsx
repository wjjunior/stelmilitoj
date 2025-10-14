import { useState, useMemo } from "react";
import {
  useAllPlanets,
  formatPopulation,
  PAGINATION,
} from "../../../shared/lib";
import { DataTable } from "../../../shared/ui/components";
import type { Planet } from "../../../shared/types";
import type { TableColumn, TableFilter } from "../../../shared/ui/components";

interface PlanetsTableProps {
  onPlanetClick?: (planet: Planet) => void;
}

export const PlanetsTable = ({ onPlanetClick }: PlanetsTableProps) => {
  const { data: allPlanets = [], isLoading, error } = useAllPlanets();
  const [currentPage, setCurrentPage] = useState<number>(
    PAGINATION.DEFAULT_PAGE
  );

  const columns: TableColumn<Planet>[] = useMemo(
    () => [
      {
        key: "name",
        label: "Name",
        sortable: true,
        render: (value) => (
          <strong className="text-yellow-400">{String(value)}</strong>
        ),
      },
      {
        key: "climate",
        label: "Climate",
        sortable: false,
      },
      {
        key: "terrain",
        label: "Terrain",
        sortable: false,
      },
      {
        key: "population",
        label: "Population",
        sortable: true,
        render: (value) => formatPopulation(String(value)),
      },
      {
        key: "diameter",
        label: "Diameter",
        sortable: true,
        render: (value) =>
          String(value) === "unknown"
            ? "Unknown"
            : `${parseInt(String(value), 10).toLocaleString()} km`,
      },
      {
        key: "residents",
        label: "Residents",
        sortable: false,
        render: (value) => (
          <span className="text-yellow-400">
            {(value as string[]).length} known
          </span>
        ),
      },
    ],
    []
  );

  const filters: TableFilter<Planet>[] = useMemo(() => {
    const climateOptions = Array.from(
      new Set(
        allPlanets.flatMap((planet) =>
          planet.climate.split(", ").map((c) => c.trim())
        )
      )
    ).map((climate) => ({ value: climate, label: climate }));

    const terrainOptions = Array.from(
      new Set(
        allPlanets.flatMap((planet) =>
          planet.terrain.split(", ").map((t) => t.trim())
        )
      )
    ).map((terrain) => ({ value: terrain, label: terrain }));

    return [
      {
        key: "climate",
        label: "Climate",
        type: "multi-select",
        options: climateOptions,
        placeholder: "Select climates...",
        searchPlaceholder: "Search climates...",
      },
      {
        key: "terrain",
        label: "Terrain",
        type: "multi-select",
        options: terrainOptions,
        placeholder: "Select terrains...",
        searchPlaceholder: "Search terrains...",
      },
    ];
  }, [allPlanets]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <DataTable
      data={allPlanets}
      columns={columns}
      filters={filters}
      onRowClick={onPlanetClick}
      title="Planets"
      pagination={{
        currentPage,
        totalPages: Math.ceil(allPlanets.length / PAGINATION.ITEMS_PER_PAGE),
        totalItems: allPlanets.length,
        itemsPerPage: PAGINATION.ITEMS_PER_PAGE,
        onPageChange: handlePageChange,
        showInfo: true,
        showFirstLast: false,
        maxVisiblePages: PAGINATION.DEFAULT_MAX_VISIBLE_PAGES,
      }}
      loading={isLoading}
      error={error ? String(error) : undefined}
      emptyMessage="The galaxy appears to be empty. This is most unusual."
    />
  );
};
