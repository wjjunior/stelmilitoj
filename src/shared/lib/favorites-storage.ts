export interface FavoritesStorage {
  getFavorites(): string[];
  addFavorite(planetUrl: string): void;
  removeFavorite(planetUrl: string): void;
  isFavorite(planetUrl: string): boolean;
}

export class LocalStorageFavoritesStorage implements FavoritesStorage {
  private readonly STORAGE_KEY = "star-wars-favorites";

  getFavorites(): string[] {
    try {
      const favorites = localStorage.getItem(this.STORAGE_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } catch {
      return [];
    }
  }

  addFavorite(planetUrl: string): void {
    const favorites = this.getFavorites();
    if (!favorites.includes(planetUrl)) {
      favorites.push(planetUrl);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
    }
  }

  removeFavorite(planetUrl: string): void {
    const favorites = this.getFavorites();
    const filteredFavorites = favorites.filter((url) => url !== planetUrl);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredFavorites));
  }

  isFavorite(planetUrl: string): boolean {
    return this.getFavorites().includes(planetUrl);
  }
}
