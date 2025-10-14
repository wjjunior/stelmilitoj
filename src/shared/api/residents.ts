import { apiClient } from "@/shared/api/config";
import type { Resident } from "@/shared/types";

export const residentsApi = {
  getByUrl: async (url: string): Promise<Resident> => {
    const response = await apiClient.get(url);
    return response.data;
  },

  getMultipleByUrls: async (urls: string[]): Promise<Resident[]> => {
    const promises = urls.map((url) => residentsApi.getByUrl(url));
    return Promise.all(promises);
  },
};
