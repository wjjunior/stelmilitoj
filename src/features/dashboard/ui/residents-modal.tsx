import { useEffect, useMemo, useCallback, Suspense, lazy } from "react";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { useResidents } from "@/shared/lib/react-query";
import { PAGINATION } from "@/shared/lib";
import { DataTable } from "@/shared/ui/components/data-table";
import { useURLState } from "@/shared/lib/hooks/use-url-state";
import type { Planet, Resident } from "@/shared/types";
import type { TableColumn } from "@/shared/ui/components/data-table";
import { ShareUrlButton } from "@/shared/ui/components";
import { groupBy, map as lodashMap, toNumber, compact, mean } from "lodash";

const MetricsCard = lazy(() =>
  import("@/shared/ui/components").then((module) => ({
    default: module.MetricsCard,
  }))
);
const PieChart = lazy(() =>
  import("@/shared/ui/components/charts/pie-chart").then((module) => ({
    default: module.PieChart,
  }))
);
const BarChart = lazy(() =>
  import("@/shared/ui/components/charts/bar-chart").then((module) => ({
    default: module.BarChart,
  }))
);

interface ResidentsModalProps {
  planet: Planet | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ResidentsModal = ({
  planet,
  isOpen,
  onClose,
}: ResidentsModalProps) => {
  const { t } = useTranslation();
  const { updateURLState, getValue } = useURLState();

  const currentPage =
    (getValue("modal.page") as number) || PAGINATION.DEFAULT_PAGE;

  const {
    data: residents = [],
    isLoading,
    error,
  } = useResidents(planet?.residents || []);

  const handlePageChange = useCallback(
    (page: number) => {
      updateURLState({
        modal: {
          page,
        },
      });
    },
    [updateURLState]
  );

  useEffect(() => {
    if (planet?.url) {
      const currentModalPage = getValue("modal.page");
      if (!currentModalPage) {
        updateURLState({
          modal: {
            page: 1,
          },
        });
      }
    }
  }, [planet?.url, getValue, updateURLState]);

  const columns: TableColumn<Resident>[] = [
    {
      key: "name",
      label: t("residents.name"),
      sortable: true,
      render: (value) => (
        <strong className="text-yellow-400">{String(value)}</strong>
      ),
    },
    {
      key: "height",
      label: t("residents.height"),
      sortable: true,
      render: (value) =>
        String(value) === "unknown"
          ? t("planets.unknown")
          : `${String(value)} cm`,
    },
    {
      key: "mass",
      label: t("residents.mass"),
      sortable: true,
      render: (value) =>
        String(value) === "unknown"
          ? t("planets.unknown")
          : `${String(value)} kg`,
    },
    {
      key: "gender",
      label: t("residents.gender"),
      sortable: true,
      render: (value) =>
        String(value) === "unknown" ? t("planets.unknown") : String(value),
    },
  ];

  const genderData = useMemo(() => {
    const normalize = (g: string | undefined) => {
      const v = (g || "unknown").toLowerCase();
      if (v === "n/a") return "na";
      if (v === "unknown") return "unknown";
      return v;
    };
    const groups = groupBy(residents, (r) => normalize(r.gender));
    return lodashMap(groups, (items, key) => ({
      name: t(`residents.genders.${key}`),
      value: items.length,
    }));
  }, [residents, t]);

  const heightData = useMemo(() => {
    return residents
      .map((r) => ({ name: r.name, height: toNumber(r.height) }))
      .filter((r) => !Number.isNaN(r.height));
  }, [residents]);

  const averageMetrics = useMemo(() => {
    const heights = compact(
      lodashMap(residents, (r) => toNumber(r.height))
    ).filter((h) => !Number.isNaN(h));

    const masses = compact(
      lodashMap(residents, (r) => toNumber(r.mass))
    ).filter((m) => !Number.isNaN(m));

    return {
      averageHeight: heights.length > 0 ? mean(heights) : undefined,
      averageMass: masses.length > 0 ? mean(masses) : undefined,
    };
  }, [residents]);

  const paginationConfig = useMemo(
    () => ({
      currentPage,
      totalPages: Math.ceil(residents.length / 5) || 1,
      totalItems: residents.length,
      itemsPerPage: 5,
      onPageChange: handlePageChange,
      showInfo: true,
      showFirstLast: false,
      maxVisiblePages: PAGINATION.COMPACT_MAX_VISIBLE_PAGES,
    }),
    [currentPage, residents.length, handlePageChange]
  );

  if (!isOpen || !planet) return null;

  const ChartLoadingFallback = () => (
    <div className="sw-loading py-6 sm:py-10">
      <div className="sw-loading-spinner"></div>
      <span className="text-sm sm:text-base">{t("app.loading")}</span>
    </div>
  );

  const ChartSection = ({
    title,
    loading,
    hasData,
    children,
    testId,
  }: {
    title: string;
    loading: boolean;
    hasData: boolean;
    children: React.ReactNode;
    testId?: string;
  }) => (
    <div data-testid={testId}>
      <h3 className="sw-title mb-3 sm:mb-4 text-xl sm:text-2xl lg:text-4xl">
        {title}
      </h3>
      {loading ? (
        <ChartLoadingFallback />
      ) : hasData ? (
        children
      ) : (
        <div className="text-center text-gray-400 py-6 sm:py-10 text-sm sm:text-base">
          {t("charts.noData")}
        </div>
      )}
    </div>
  );

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-lg max-w-6xl w-full max-h-[95vh] sm:max-h-[90vh] flex flex-col border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-700 flex-shrink-0">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-yellow-400 truncate pr-2">
            {t("residents.modalTitle", { planetName: planet.name })}
          </h2>
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <ShareUrlButton />
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1 sm:p-2"
              data-testid="close-modal-button"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 sm:space-y-8 pb-16 sm:pb-20">
          <Suspense fallback={<ChartLoadingFallback />}>
            <MetricsCard
              averageHeight={averageMetrics.averageHeight}
              averageMass={averageMetrics.averageMass}
              loading={isLoading}
            />
          </Suspense>

          <DataTable
            data={residents}
            columns={columns}
            title=""
            loading={isLoading}
            error={error ? String(error) : undefined}
            emptyMessage={t("residents.noResidents")}
            pagination={paginationConfig}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <ChartSection
              title=""
              loading={isLoading}
              hasData={genderData.length > 0}
              testId="gender-chart-container"
            >
              <Suspense fallback={<ChartLoadingFallback />}>
                <PieChart data={genderData} title={t("residents.gender")} />
              </Suspense>
            </ChartSection>

            <ChartSection
              title=""
              loading={isLoading}
              hasData={heightData.length > 0}
              testId="height-chart-container"
            >
              <Suspense fallback={<ChartLoadingFallback />}>
                <BarChart
                  data={heightData.map((d) => ({
                    name: d.name,
                    value: d.height,
                  }))}
                  title={t("residents.height")}
                />
              </Suspense>
            </ChartSection>
          </div>
        </div>
      </div>
    </div>
  );
};
