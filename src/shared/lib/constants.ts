export const cacheKeys = {
  planets: {
    all: ["PLANETS_ALL"],
    paginated: (page: number) => ["PLANETS_PAGINATED", page],
    byId: (id: string) => ["PLANET", id],
    byUrl: (url: string) => ["PLANET_URL", url],
  },
  residents: {
    byUrl: (url: string) => ["RESIDENT", url],
    multiple: (urls: string[]) => ["RESIDENTS", urls],
  },
};

export const SECONDS_IN_MINUTE = 60;
export const MILLISECONDS_IN_SECOND = 1000;
export const MINUTES_IN_HOUR = 60;
export const HOURS_IN_DAY = 24;

export const SECONDS_IN_HOUR = SECONDS_IN_MINUTE * MINUTES_IN_HOUR;
export const SECONDS_IN_DAY = SECONDS_IN_HOUR * HOURS_IN_DAY;
export const MILLISECONDS_IN_MINUTE =
  SECONDS_IN_MINUTE * MILLISECONDS_IN_SECOND;
export const MILLISECONDS_IN_HOUR = SECONDS_IN_HOUR * MILLISECONDS_IN_SECOND;
export const MILLISECONDS_IN_DAY = SECONDS_IN_DAY * MILLISECONDS_IN_SECOND;

export const CACHE_TIME = {
  SHORT: 5 * MILLISECONDS_IN_MINUTE, // 5 minutes
  MEDIUM: 10 * MILLISECONDS_IN_MINUTE, // 10 minutes
  LONG: 30 * MILLISECONDS_IN_MINUTE, // 30 minutes
  VERY_LONG: 1 * MILLISECONDS_IN_HOUR, // 1 hour
} as const;

export const STALE_TIME = {
  SHORT: 1 * MILLISECONDS_IN_MINUTE, // 1 minute
  MEDIUM: 5 * MILLISECONDS_IN_MINUTE, // 5 minutes
  LONG: 10 * MILLISECONDS_IN_MINUTE, // 10 minutes
  VERY_LONG: 30 * MILLISECONDS_IN_MINUTE, // 30 minutes
} as const;

// Pagination constants
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  ITEMS_PER_PAGE: 10,
  DEFAULT_MAX_VISIBLE_PAGES: 5,
  COMPACT_MAX_VISIBLE_PAGES: 3,
  ADVANCED_MAX_VISIBLE_PAGES: 7,
  FIRST_PAGE_THRESHOLD: 2,
  LAST_PAGE_THRESHOLD: 2,
  ELLIPSIS_THRESHOLD: 3,
} as const;

// Population formatting constants
export const POPULATION_FORMATTING = {
  BILLION_THRESHOLD: 1000000000,
  MILLION_THRESHOLD: 1000000,
  THOUSAND_THRESHOLD: 1000,
  DECIMAL_PLACES: 1,
  BASE_RADIX: 10,
} as const;

// UI component constants
export const UI_CONSTANTS = {
  ICON_SIZE: 16,
  SPACING: {
    SMALL: 2,
    MEDIUM: 4,
    LARGE: 6,
  },
  SIZES: {
    CONTAINER_MAX_WIDTH: 6, // max-w-6xl
    PADDING: 4, // px-4
    HEADER_PADDING: 8, // py-8
    FOOTER_MARGIN_TOP: 12, // mt-12
    FOOTER_PADDING: 8, // py-8
  },
} as const;

// Sort direction constants
export const SORT_DIRECTION = {
  ASC: "asc",
  DESC: "desc",
} as const;

export type SortDirection =
  (typeof SORT_DIRECTION)[keyof typeof SORT_DIRECTION];
