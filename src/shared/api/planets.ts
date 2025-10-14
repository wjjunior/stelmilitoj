import { apiClient } from "@/shared/api/config";
import type { ApiResponse, Planet } from "@/shared/types";

export const planetsApi = {
  getAll: async (page = 1): Promise<ApiResponse<Planet>> => {
    const response = await apiClient.get(`/planets/?page=${page}`);
    return response.data;
  },

  getById: async (id: string): Promise<Planet> => {
    const response = await apiClient.get(`/planets/${id}/`);
    return response.data;
  },

  getByUrl: async (url: string): Promise<Planet> => {
    const response = await apiClient.get(url);
    return response.data;
  },

  getAllPlanets: async (): Promise<Planet[]> => {
    const allPlanets: Planet[] = [];
    let nextUrl: string | null = "/planets/";

    while (nextUrl) {
      const response = await apiClient.get(nextUrl);
      const data: ApiResponse<Planet> = response.data;
      allPlanets.push(...data.results);
      nextUrl = data.next
        ? data.next.replace(apiClient.defaults.baseURL!, "")
        : null;
    }

    return allPlanets;
  },
};
