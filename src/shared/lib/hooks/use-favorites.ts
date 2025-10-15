import { useState, useEffect, useCallback } from "react";
import type { FavoritesStorage } from "../favorites-storage";

export interface UseFavoritesOptions {
  storage?: FavoritesStorage;
}

export interface UseFavoritesReturn {
  favorites: string[];
  isFavorite: (planetUrl: string) => boolean;
  toggleFavorite: (planetUrl: string) => void;
  addFavorite: (planetUrl: string) => void;
  removeFavorite: (planetUrl: string) => void;
}

export const useFavorites = (
  options: UseFavoritesOptions = {}
): UseFavoritesReturn => {
  const [favorites, setFavorites] = useState<string[]>([]);

  const storage = options.storage;

  useEffect(() => {
    if (storage) {
      setFavorites(storage.getFavorites());
    }
  }, [storage]);

  const isFavorite = useCallback(
    (planetUrl: string): boolean => {
      return favorites.includes(planetUrl);
    },
    [favorites]
  );

  const addFavorite = useCallback(
    (planetUrl: string) => {
      if (!favorites.includes(planetUrl)) {
        const newFavorites = [...favorites, planetUrl];
        setFavorites(newFavorites);
        storage?.addFavorite(planetUrl);
      }
    },
    [favorites, storage]
  );

  const removeFavorite = useCallback(
    (planetUrl: string) => {
      const newFavorites = favorites.filter((url) => url !== planetUrl);
      setFavorites(newFavorites);
      storage?.removeFavorite(planetUrl);
    },
    [favorites, storage]
  );

  const toggleFavorite = useCallback(
    (planetUrl: string) => {
      if (isFavorite(planetUrl)) {
        removeFavorite(planetUrl);
      } else {
        addFavorite(planetUrl);
      }
    },
    [isFavorite, removeFavorite, addFavorite]
  );

  return {
    favorites,
    isFavorite,
    toggleFavorite,
    addFavorite,
    removeFavorite,
  };
};
