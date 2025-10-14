import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { useResidents } from "../../../lib/react-query";
import { PAGINATION } from "../../../lib";
import { DataTable } from "../data-table";
import type { Planet, Resident } from "../../../types";
import type { TableColumn } from "../data-table";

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
  const [currentPage, setCurrentPage] = useState<number>(
    PAGINATION.DEFAULT_PAGE
  );
  const {
    data: residents = [],
    isLoading,
    error,
  } = useResidents(planet?.residents || []);

  useEffect(() => {
    setCurrentPage(PAGINATION.DEFAULT_PAGE);
  }, [planet?.url]);

  if (!isOpen || !planet) return null;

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

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-lg max-w-6xl w-full max-h-[90vh] flex flex-col border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-700 flex-shrink-0">
          <h2 className="text-2xl font-bold text-yellow-400">
            {t("residents.modalTitle", { planetName: planet.name })}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-h-[calc(90vh-120px)]">
            <DataTable
              data={residents}
              columns={columns}
              title=""
              loading={isLoading}
              error={error ? String(error) : undefined}
              emptyMessage={t("residents.noResidents")}
              pagination={{
                currentPage,
                totalPages: Math.ceil(residents.length / 5) || 1,
                totalItems: residents.length,
                itemsPerPage: 5,
                onPageChange: setCurrentPage,
                showInfo: true,
                showFirstLast: false,
                maxVisiblePages: PAGINATION.COMPACT_MAX_VISIBLE_PAGES,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
