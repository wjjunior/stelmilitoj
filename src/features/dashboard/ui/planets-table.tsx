import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Star } from "lucide-react";
import {
  useAllPlanets,
  formatPopulation,
  PAGINATION,
  type SortDirection,
  useFavorites,
  LocalStorageFavoritesStorage,
} from "@/shared/lib";
import { DataTable } from "@/shared/ui/components";
import { useURLState } from "@/shared/lib/hooks/use-url-state";
import type { Planet } from "@/shared/types";
import type { TableColumn, TableFilter } from "@/shared/ui/components";

interface PlanetsTableProps {
  onPlanetClick?: (planet: Planet) => void;
}

export const PlanetsTable = ({ onPlanetClick }: PlanetsTableProps) => {
  const { t } = useTranslation();
  const { updateURLState, getValue } = useURLState();
  const { data: allPlanets = [], isLoading, error } = useAllPlanets();
  const favoritesStorage = useMemo(
    () => new LocalStorageFavoritesStorage(),
    []
  );
  const { isFavorite, toggleFavorite } = useFavorites({
    storage: favoritesStorage,
  });

  const currentPage = (getValue("page") as number) || PAGINATION.DEFAULT_PAGE;
  const activeFilters = useMemo(
    () => ({
      climate: (getValue("filters.climate") as string[]) || [],
      terrain: (getValue("filters.terrain") as string[]) || [],
    }),
    [getValue]
  );

  const sortConfig = useMemo(() => {
    const field = getValue("sort.field") as string;
    const direction = getValue("sort.direction") as "asc" | "desc";

    return field && direction ? { field, direction } : undefined;
  }, [getValue]);

  const columns: TableColumn<Planet>[] = useMemo(
    () => [
      {
        key: "favorite",
        label: "",
        sortable: false,
        render: (_, planet) => (
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(planet.url);
            }}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
            aria-label={
              isFavorite(planet.url)
                ? "Remove from favorites"
                : "Add to favorites"
            }
          >
            <Star
              size={16}
              className={
                isFavorite(planet.url)
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-400"
              }
            />
          </button>
        ),
      },
      {
        key: "name",
        label: t("planets.name"),
        sortable: true,
        render: (value) => (
          <strong className="text-yellow-400 text-xs sm:text-sm">
            {String(value)}
          </strong>
        ),
      },
      {
        key: "climate",
        label: t("planets.climate"),
        sortable: false,
        render: (value) => (
          <span className="text-xs sm:text-sm">{String(value)}</span>
        ),
      },
      {
        key: "terrain",
        label: t("planets.terrain"),
        sortable: false,
        render: (value) => (
          <span className="text-xs sm:text-sm">{String(value)}</span>
        ),
      },
      {
        key: "population",
        label: t("planets.population"),
        sortable: true,
        render: (value) => (
          <span className="text-xs sm:text-sm">
            {formatPopulation(String(value))}
          </span>
        ),
      },
      {
        key: "diameter",
        label: t("planets.diameter"),
        sortable: true,
        render: (value) => (
          <span className="text-xs sm:text-sm">
            {String(value) === "unknown"
              ? t("planets.unknown")
              : `${parseInt(String(value), 10).toLocaleString()} km`}
          </span>
        ),
      },
      {
        key: "residents",
        label: t("planets.residents"),
        sortable: false,
        render: (value) => (
          <span className="text-yellow-400 text-xs sm:text-sm">
            {t("planets.residentsCount", { count: (value as string[]).length })}
          </span>
        ),
      },
    ],
    [t, isFavorite, toggleFavorite]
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
        label: t("planets.filters.climate.label"),
        type: "multi-select",
        options: climateOptions,
        placeholder: t("planets.filters.climate.placeholder"),
        searchPlaceholder: t("planets.filters.climate.searchPlaceholder"),
      },
      {
        key: "terrain",
        label: t("planets.filters.terrain.label"),
        type: "multi-select",
        options: terrainOptions,
        placeholder: t("planets.filters.terrain.placeholder"),
        searchPlaceholder: t("planets.filters.terrain.searchPlaceholder"),
      },
    ];
  }, [allPlanets, t]);

  const handlePageChange = (page: number) => {
    updateURLState({
      page,
    });
  };

  const handleFilterChange = (filters: Record<string, unknown>) => {
    updateURLState({
      filters: {
        climate: (filters.climate as string[]) || [],
        terrain: (filters.terrain as string[]) || [],
      },
    });
  };

  const handleSort = (field: string, direction: SortDirection) => {
    updateURLState({
      sort: {
        field,
        direction,
      },
    });
  };

  return (
    <DataTable
      data={allPlanets}
      columns={columns}
      filters={filters}
      onRowClick={onPlanetClick}
      onFilter={handleFilterChange}
      onSort={handleSort}
      title={t("planets.title")}
      initialFilters={activeFilters}
      initialSort={sortConfig}
      pagination={{
        currentPage,
        itemsPerPage: PAGINATION.ITEMS_PER_PAGE,
        onPageChange: handlePageChange,
        showInfo: true,
        showFirstLast: false,
        maxVisiblePages: PAGINATION.DEFAULT_MAX_VISIBLE_PAGES,
      }}
      loading={isLoading}
      error={error ? String(error) : undefined}
      emptyMessage={t("planets.emptyMessage")}
    />
  );
};
