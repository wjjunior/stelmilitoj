import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import { filter, every, sortBy, toLower, includes } from "lodash";
import { SearchableMultiSelect } from "../searchable-multi-select";
import { Pagination } from "../pagination";
import { PAGINATION, SORT_DIRECTION, type SortDirection } from "@/shared/lib";
import type { DataTableProps, SortConfig, TableFilter } from "./types";

export const DataTable = <T extends object>({
  data,
  columns,
  filters = [],
  onSort,
  onFilter,
  onRowClick,
  pagination,
  loading = false,
  error = null,
  emptyMessage = "No data found",
  className = "",
  rowClassName,
  title = "Data Table",
  initialFilters = {},
  initialSort = undefined,
}: DataTableProps<T>) => {
  const { t } = useTranslation();
  const [userSortConfig, setUserSortConfig] = useState<SortConfig | null>(null);
  const [userActiveFilters, setUserActiveFilters] = useState<
    Record<string, unknown>
  >({});

  const sortConfig = userSortConfig || initialSort || null;
  const activeFilters =
    Object.keys(userActiveFilters).length > 0
      ? userActiveFilters
      : initialFilters;

  const filteredAndSortedData = useMemo(() => {
    let filtered = filter(data, (item) => {
      return every(Object.entries(activeFilters), ([key, value]) => {
        if (!value || (Array.isArray(value) && value.length === 0)) {
          return true;
        }

        const itemValue = (item as Record<string, unknown>)[key];
        const itemValueStr = String(itemValue);

        if (Array.isArray(value)) {
          return value.some((filterValue) => {
            const filterStr = toLower(String(filterValue));
            const itemStr = toLower(itemValueStr);

            if (key === "climate" || key === "terrain") {
              const itemValues = itemStr.split(", ").map((v) => v.trim());
              return itemValues.some((itemVal) => itemVal === filterStr);
            }

            return includes(itemStr, filterStr);
          });
        }

        return includes(toLower(itemValueStr), toLower(String(value)));
      });
    });

    if (sortConfig) {
      filtered = sortBy(filtered, (item) => {
        const value = (item as Record<string, unknown>)[sortConfig.field];
        return typeof value === "string" ? toLower(value) : value;
      });

      if (sortConfig.direction === SORT_DIRECTION.DESC) {
        filtered.reverse();
      }
    }

    return filtered;
  }, [data, activeFilters, sortConfig]);

  const paginatedData = useMemo(() => {
    if (!pagination) return filteredAndSortedData;

    const startIndex = (pagination.currentPage - 1) * pagination.itemsPerPage;
    const endIndex = startIndex + pagination.itemsPerPage;
    return filteredAndSortedData.slice(startIndex, endIndex);
  }, [filteredAndSortedData, pagination]);

  const handleSort = (field: string) => {
    const newDirection: SortDirection =
      sortConfig?.field === field && sortConfig.direction === SORT_DIRECTION.ASC
        ? SORT_DIRECTION.DESC
        : SORT_DIRECTION.ASC;

    const newSortConfig: SortConfig = { field, direction: newDirection };
    setUserSortConfig(newSortConfig);
    onSort?.(field, newDirection);
  };

  const handleFilterChange = (filterKey: string, value: unknown) => {
    const newFilters = { ...activeFilters, [filterKey]: value };
    setUserActiveFilters(newFilters);
    onFilter?.(newFilters);
  };

  const getSortIcon = (field: string) => {
    if (sortConfig?.field !== field)
      return <ChevronsUpDown className="w-4 h-4" />;
    return sortConfig.direction === SORT_DIRECTION.ASC ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  const renderFilter = (filter: TableFilter<T>) => {
    switch (filter.type) {
      case "text":
        return (
          <input
            type="text"
            value={String(activeFilters[filter.key as string] || "")}
            onChange={(e) =>
              handleFilterChange(filter.key as string, e.target.value)
            }
            placeholder={filter.placeholder}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
          />
        );
      case "select":
        return (
          <select
            value={String(activeFilters[filter.key as string] || "")}
            onChange={(e) =>
              handleFilterChange(filter.key as string, e.target.value)
            }
            className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
          >
            <option value="">{t("common.all")}</option>
            {filter.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case "multi-select":
        return (
          <SearchableMultiSelect
            options={filter.options || []}
            selectedValues={
              (activeFilters[filter.key as string] as string[]) || []
            }
            onSelectionChange={(values) =>
              handleFilterChange(filter.key as string, values)
            }
            placeholder={filter.placeholder}
            searchPlaceholder={filter.searchPlaceholder}
            title={filter.label}
            className="text-white"
          />
        );
      default:
        return null;
    }
  };

  const renderMobileCard = (item: T, index: number) => {
    const mainColumn = columns.find((col) => col.key === "name") || columns[0];
    const otherColumns = columns.filter((col) => col.key !== mainColumn.key);

    const mainValue =
      mainColumn.key in item ? item[mainColumn.key as keyof T] : undefined;

    return (
      <div
        key={index}
        onClick={() => onRowClick?.(item)}
        className={`${onRowClick ? "cursor-pointer" : ""} ${
          rowClassName?.(item, index) || ""
        } bg-gray-800 border border-gray-700 rounded-lg p-4 mb-3 hover:bg-gray-750 transition-colors`}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-gray-900 text-sm font-bold">
                  {String(mainValue || "")
                    .charAt(0)
                    .toUpperCase()}
                </span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-base truncate">
                {String(mainValue || "")}
              </h3>
              <p className="text-gray-400 text-xs">{mainColumn.label}</p>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            {otherColumns.map((column) => {
              const value =
                column.key in item ? item[column.key as keyof T] : undefined;
              if (!value) return null;

              return (
                <div
                  key={column.key as string}
                  className="flex justify-between items-start"
                >
                  <span className="text-gray-400 text-xs font-medium min-w-0 flex-1 mr-2">
                    {column.label}:
                  </span>
                  <span className="text-gray-300 text-xs text-right min-w-0 flex-1">
                    {column.render ? column.render(value, item) : String(value)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="sw-loading">
        <div className="sw-loading-spinner"></div>
        <span>{t("app.loading")}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="sw-error">
        <h3>{t("app.error")}</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className={`sw-card ${className}`} data-testid="data-table">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 gap-2">
        <h2 className="sw-title text-2xl sm:text-3xl lg:text-4xl">{title}</h2>
        <div className="text-xs sm:text-sm text-gray-400">
          {t("dataTable.filteredItems", {
            showing: paginatedData.length,
            filtered: filteredAndSortedData.length,
            total: data.length,
          })}
        </div>
      </div>

      {filters.length > 0 && (
        <div className="mb-4 sm:mb-6 space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 items-stretch sm:items-end justify-end">
            {filters.map((filter) => (
              <div
                key={filter.key as string}
                className="flex flex-col min-w-0 sm:min-w-fit"
              >
                {filter.type !== "multi-select" && (
                  <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1 sm:mb-2">
                    {filter.label}
                  </label>
                )}
                {renderFilter(filter)}
              </div>
            ))}
          </div>
        </div>
      )}

      <>
        <div className="block md:hidden">
          {paginatedData.length > 0 ? (
            <div className="space-y-3">
              {paginatedData.map((item, index) =>
                renderMobileCard(item, index)
              )}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-400 text-sm">
              {emptyMessage}
            </div>
          )}
        </div>

        <div className="hidden md:block overflow-x-auto -mx-4 sm:mx-0">
          <table className="sw-table w-full">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key as string}
                    className={`${column.className || ""} ${
                      column.sortable !== false
                        ? "cursor-pointer hover:bg-gray-700 select-none"
                        : ""
                    } px-2 sm:px-4`}
                    onClick={() =>
                      column.sortable !== false &&
                      handleSort(column.key as string)
                    }
                  >
                    <div className="flex items-center gap-1 sm:gap-2">
                      <span className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                        {column.label}
                      </span>
                      {column.sortable !== false &&
                        getSortIcon(column.key as string)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((item, index) => (
                  <tr
                    key={index}
                    onClick={() => onRowClick?.(item)}
                    className={`${onRowClick ? "cursor-pointer" : ""} ${
                      rowClassName?.(item, index) || ""
                    }`}
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key as string}
                        className={`${column.className} px-2 sm:px-4 py-2 sm:py-4`}
                      >
                        <div className="text-xs sm:text-sm">
                          {column.render
                            ? column.render(
                                column.key in item
                                  ? item[column.key as keyof T]
                                  : undefined,
                                item
                              )
                            : column.key in item
                            ? String(item[column.key as keyof T] || "")
                            : ""}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-6 sm:py-8 text-gray-400 text-sm sm:text-base"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </>

      {pagination && filteredAndSortedData.length > 0 && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={
            pagination.totalPages ??
            Math.ceil(filteredAndSortedData.length / pagination.itemsPerPage)
          }
          totalItems={pagination.totalItems ?? filteredAndSortedData.length}
          itemsPerPage={pagination.itemsPerPage}
          onPageChange={pagination.onPageChange}
          showInfo={pagination.showInfo}
          showFirstLast={pagination.showFirstLast}
          maxVisiblePages={
            pagination.maxVisiblePages || PAGINATION.DEFAULT_MAX_VISIBLE_PAGES
          }
        />
      )}
    </div>
  );
};
