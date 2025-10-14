import { useQuery } from "@tanstack/react-query";
import { residentsApi } from "@/shared/api";
import { cacheKeys, CACHE_TIME, STALE_TIME } from "@/shared/lib/constants";

export const useResidents = (urls: string[]) => {
  return useQuery({
    queryKey: cacheKeys.residents.multiple(urls),
    queryFn: () => residentsApi.getMultipleByUrls(urls),
    enabled: urls.length > 0,
    staleTime: STALE_TIME.MEDIUM,
    gcTime: CACHE_TIME.MEDIUM,
  });
};

export const useResident = (url: string) => {
  return useQuery({
    queryKey: cacheKeys.residents.byUrl(url),
    queryFn: () => residentsApi.getByUrl(url),
    enabled: !!url,
    staleTime: STALE_TIME.MEDIUM,
    gcTime: CACHE_TIME.MEDIUM,
  });
};
