import {
  flow,
  isString,
  isNaN as isNaNValue,
  parseInt as parseInteger,
} from "lodash";
import { POPULATION_FORMATTING } from "@/shared/lib/constants";

interface PopulationFormatter {
  threshold: number;
  suffix: string;
}

const POPULATION_FORMATTERS: readonly PopulationFormatter[] = [
  { threshold: POPULATION_FORMATTING.BILLION_THRESHOLD, suffix: "B" },
  { threshold: POPULATION_FORMATTING.MILLION_THRESHOLD, suffix: "M" },
  { threshold: POPULATION_FORMATTING.THOUSAND_THRESHOLD, suffix: "K" },
] as const;

const parsePopulation = (population: string): number => {
  const cleanedPopulation = population.replace(/,/g, "");
  const parsedNumber = parseInteger(
    cleanedPopulation,
    POPULATION_FORMATTING.BASE_RADIX
  );
  return isNaNValue(parsedNumber) ? 0 : parsedNumber;
};

const formatNumberWithSuffix = (num: number): string => {
  const formatter = POPULATION_FORMATTERS.find(
    ({ threshold }) => num >= threshold
  );

  if (!formatter) {
    return num.toString();
  }

  const formattedValue = (num / formatter.threshold).toFixed(
    POPULATION_FORMATTING.DECIMAL_PLACES
  );
  return `${formattedValue}${formatter.suffix}`;
};

const isUnknownPopulation = (population: string): boolean =>
  !isString(population) || population.toLowerCase() === "unknown";

export const formatPopulation = flow(
  (population: string): number | "unknown" =>
    isUnknownPopulation(population) ? "unknown" : parsePopulation(population),
  (value: number | "unknown"): string =>
    value === "unknown" ? "Unknown" : formatNumberWithSuffix(value)
);
