import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { get, set, isArray } from "lodash";

export type URLState = Record<string, unknown>;

export interface URLStateConfig {
  parseArrays?: boolean;
  parseNumbers?: boolean;
  arraySeparator?: string;
}

/**
 * Hook for managing application state in URL parameters
 *
 * @example
 * ```tsx
 * const { getValue, updateURLState } = useURLState();
 * updateURLState({ search: "luke" });
 * const searchTerm = getValue("search");
 * ```
 */
export const useURLState = (config: URLStateConfig = {}) => {
  const {
    parseArrays = true,
    parseNumbers = true,
    arraySeparator = ",",
  } = config;

  const [searchParams, setSearchParams] = useSearchParams();
  const [urlState, setUrlState] = useState<URLState>({});

  const parseValue = useCallback(
    (value: string): unknown => {
      if (!value) return value;

      if (parseNumbers && /^\d+$/.test(value)) {
        return parseInt(value, 10);
      }

      if (parseNumbers && /^\d+\.\d+$/.test(value)) {
        return parseFloat(value);
      }

      if (parseArrays && value.includes(arraySeparator)) {
        return value.split(arraySeparator);
      }

      return value;
    },
    [parseArrays, parseNumbers, arraySeparator]
  );

  const serializeValue = useCallback(
    (value: unknown): string | null => {
      if (value === null || value === undefined || value === "") {
        return null;
      }

      if (isArray(value)) {
        return value.join(arraySeparator);
      }

      return String(value);
    },
    [arraySeparator]
  );

  useEffect(() => {
    const newState: URLState = {};

    searchParams.forEach((value, key) => {
      const parsedValue = parseValue(value);
      set(newState, key, parsedValue);
    });

    setUrlState(newState);
  }, [searchParams, parseValue]);

  const updateURLState = useCallback(
    (updates: Partial<URLState>) => {
      const newSearchParams = new URLSearchParams(searchParams);

      const processUpdates = (obj: Record<string, unknown>, prefix = "") => {
        Object.entries(obj).forEach(([key, value]) => {
          const paramName = prefix ? `${prefix}.${key}` : key;

          if (value && typeof value === "object" && !isArray(value)) {
            processUpdates(value as Record<string, unknown>, paramName);
          } else {
            const serializedValue = serializeValue(value);
            if (serializedValue !== null) {
              newSearchParams.set(paramName, serializedValue);
            } else {
              newSearchParams.delete(paramName);
            }
          }
        });
      };

      processUpdates(updates);
      setSearchParams(newSearchParams, { replace: true });
    },
    [searchParams, setSearchParams, serializeValue]
  );

  const getShareableURL = useCallback(() => {
    const url = new URL(window.location.href);
    const decodedSearch = decodeURIComponent(url.search);
    url.search = decodedSearch.replace(/%2C/g, ",");
    return url.toString();
  }, []);

  const copyShareableURL = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(getShareableURL());
      return true;
    } catch {
      return false;
    }
  }, [getShareableURL]);

  const getValue = useCallback(
    (path: string) => {
      return get(urlState, path);
    },
    [urlState]
  );

  return {
    updateURLState,
    copyShareableURL,
    getValue,
  };
};
