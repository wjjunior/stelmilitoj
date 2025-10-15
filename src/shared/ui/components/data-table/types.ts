import type { SortDirection } from "../../../lib";

export interface TableColumn<T = object> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, item: T) => React.ReactNode;
  className?: string;
}

export interface TableFilter<T = object> {
  key: keyof T;
  label: string;
  type: "text" | "select" | "multi-select";
  options?: { value: string; label: string }[];
  placeholder?: string;
  searchPlaceholder?: string;
}

export interface SortConfig {
  field: string;
  direction: SortDirection;
}

export interface PaginationConfig {
  currentPage: number;
  totalPages?: number;
  totalItems?: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  showInfo?: boolean;
  showFirstLast?: boolean;
  maxVisiblePages?: number;
}

export interface DataTableProps<T = object> {
  data: T[];
  columns: TableColumn<T>[];
  filters?: TableFilter<T>[];
  onSort?: (field: string, direction: SortDirection) => void;
  onFilter?: (filters: Record<string, unknown>) => void;
  onRowClick?: (item: T) => void;
  pagination?: PaginationConfig;
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  className?: string;
  rowClassName?: (item: T, index: number) => string;
  title?: string;
  initialFilters?: Record<string, unknown>;
  initialSort?: SortConfig | null;
}
