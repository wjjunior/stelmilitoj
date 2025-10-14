import { useQuery } from "@tanstack/react-query";
import { planetsApi } from "@/shared/api";
import { cacheKeys, CACHE_TIME, STALE_TIME } from "@/shared/lib/constants";

export const usePlanets = (page: number = 1) => {
  return useQuery({
    queryKey: cacheKeys.planets.paginated(page),
    queryFn: () => planetsApi.getAll(page),
    staleTime: STALE_TIME.MEDIUM,
    gcTime: CACHE_TIME.MEDIUM,
  });
};

export const useAllPlanets = () => {
  return useQuery({
    queryKey: cacheKeys.planets.all,
    queryFn: () => planetsApi.getAllPlanets(),
    staleTime: STALE_TIME.LONG,
    gcTime: CACHE_TIME.LONG,
  });
};

export const usePlanet = (id: string) => {
  return useQuery({
    queryKey: cacheKeys.planets.byId(id),
    queryFn: () => planetsApi.getById(id),
    enabled: !!id,
    staleTime: STALE_TIME.MEDIUM,
    gcTime: CACHE_TIME.MEDIUM,
  });
};
