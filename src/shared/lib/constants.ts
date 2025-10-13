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
