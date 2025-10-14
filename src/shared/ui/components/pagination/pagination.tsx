import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PAGINATION, UI_CONSTANTS } from "@/shared/lib";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  showInfo?: boolean;
  showFirstLast?: boolean;
  maxVisiblePages?: number;
  className?: string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  showInfo = true,
  showFirstLast = false,
  maxVisiblePages = PAGINATION.DEFAULT_MAX_VISIBLE_PAGES,
  className = "",
}: PaginationProps) => {
  const { t } = useTranslation();

  if (totalPages <= PAGINATION.DEFAULT_PAGE) return null;

  const getVisiblePages = (): number[] => {
    if (totalPages <= maxVisiblePages) {
      return Array.from(
        { length: totalPages },
        (_, i) => i + PAGINATION.DEFAULT_PAGE
      );
    }

    const halfVisible = Math.floor(
      maxVisiblePages / PAGINATION.FIRST_PAGE_THRESHOLD
    );
    let start = Math.max(PAGINATION.DEFAULT_PAGE, currentPage - halfVisible);
    const end = Math.min(
      totalPages,
      start + maxVisiblePages - PAGINATION.DEFAULT_PAGE
    );

    if (end - start + PAGINATION.DEFAULT_PAGE < maxVisiblePages) {
      start = Math.max(
        PAGINATION.DEFAULT_PAGE,
        end - maxVisiblePages + PAGINATION.DEFAULT_PAGE
      );
    }

    return Array.from(
      { length: end - start + PAGINATION.DEFAULT_PAGE },
      (_, i) => start + i
    );
  };

  const visiblePages = getVisiblePages();
  const startItem =
    (currentPage - PAGINATION.DEFAULT_PAGE) * itemsPerPage +
    PAGINATION.DEFAULT_PAGE;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="sw-pagination">
        {showFirstLast && currentPage > PAGINATION.FIRST_PAGE_THRESHOLD && (
          <>
            <button
              className="sw-pagination-button"
              onClick={() => onPageChange(PAGINATION.DEFAULT_PAGE)}
              disabled={currentPage === PAGINATION.DEFAULT_PAGE}
            >
              {PAGINATION.DEFAULT_PAGE}
            </button>
            {currentPage > PAGINATION.ELLIPSIS_THRESHOLD && (
              <span className="sw-pagination-info">...</span>
            )}
          </>
        )}

        <button
          className="sw-pagination-button"
          onClick={() => onPageChange(currentPage - PAGINATION.DEFAULT_PAGE)}
          disabled={currentPage === PAGINATION.DEFAULT_PAGE}
        >
          <ChevronLeftIcon size={UI_CONSTANTS.ICON_SIZE} />
        </button>

        {visiblePages.map((page) => (
          <button
            key={page}
            className={`sw-pagination-button ${
              page === currentPage
                ? "bg-yellow-400 text-slate-900 border-yellow-400"
                : ""
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}

        <button
          className="sw-pagination-button"
          onClick={() => onPageChange(currentPage + PAGINATION.DEFAULT_PAGE)}
          disabled={currentPage === totalPages}
        >
          <ChevronRightIcon size={UI_CONSTANTS.ICON_SIZE} />
        </button>

        {showFirstLast &&
          currentPage < totalPages - PAGINATION.DEFAULT_PAGE && (
            <>
              {currentPage < totalPages - PAGINATION.LAST_PAGE_THRESHOLD && (
                <span className="sw-pagination-info">...</span>
              )}
              <button
                className="sw-pagination-button"
                onClick={() => onPageChange(totalPages)}
                disabled={currentPage === totalPages}
              >
                {totalPages}
              </button>
            </>
          )}
      </div>

      {showInfo && (
        <div className="text-center">
          <span className="sw-pagination-info">
            {t("pagination.pageOf", {
              current: currentPage,
              total: totalPages,
            })}
          </span>
          <div className={`mt-${UI_CONSTANTS.SPACING.SMALL}`}>
            <small className="text-slate-400">
              {t("pagination.showing", {
                start: startItem,
                end: endItem,
                total: totalItems,
              })}
            </small>
          </div>
        </div>
      )}
    </div>
  );
};
