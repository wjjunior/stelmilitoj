import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useFavorites } from "./use-favorites";
import type { FavoritesStorage } from "../favorites-storage";

const mockStorage: FavoritesStorage = {
  getFavorites: vi.fn(),
  addFavorite: vi.fn(),
  removeFavorite: vi.fn(),
  isFavorite: vi.fn(),
};

describe("useFavorites", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should initialize with empty favorites when no storage provided", () => {
    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite("test-url")).toBe(false);
  });

  it("should load favorites from storage on mount", () => {
    const mockFavorites = ["url1", "url2", "url3"];
    vi.mocked(mockStorage.getFavorites).mockReturnValue(mockFavorites);

    const { result } = renderHook(() => useFavorites({ storage: mockStorage }));

    expect(mockStorage.getFavorites).toHaveBeenCalledOnce();
    expect(result.current.favorites).toEqual(mockFavorites);
  });

  it("should check if a planet is favorite correctly", () => {
    const mockFavorites = ["url1", "url2"];
    vi.mocked(mockStorage.getFavorites).mockReturnValue(mockFavorites);

    const { result } = renderHook(() => useFavorites({ storage: mockStorage }));

    expect(result.current.isFavorite("url1")).toBe(true);
    expect(result.current.isFavorite("url2")).toBe(true);
    expect(result.current.isFavorite("url3")).toBe(false);
  });

  it("should add a favorite", () => {
    vi.mocked(mockStorage.getFavorites).mockReturnValue([]);

    const { result } = renderHook(() => useFavorites({ storage: mockStorage }));

    act(() => {
      result.current.addFavorite("new-url");
    });

    expect(result.current.favorites).toContain("new-url");
    expect(result.current.isFavorite("new-url")).toBe(true);
    expect(mockStorage.addFavorite).toHaveBeenCalledWith("new-url");
  });

  it("should not add duplicate favorites", () => {
    const mockFavorites = ["existing-url"];
    vi.mocked(mockStorage.getFavorites).mockReturnValue(mockFavorites);

    const { result } = renderHook(() => useFavorites({ storage: mockStorage }));

    act(() => {
      result.current.addFavorite("existing-url");
    });

    expect(result.current.favorites).toEqual(["existing-url"]);
    expect(mockStorage.addFavorite).not.toHaveBeenCalled();
  });

  it("should remove a favorite", () => {
    const mockFavorites = ["url1", "url2", "url3"];
    vi.mocked(mockStorage.getFavorites).mockReturnValue(mockFavorites);

    const { result } = renderHook(() => useFavorites({ storage: mockStorage }));

    act(() => {
      result.current.removeFavorite("url2");
    });

    expect(result.current.favorites).toEqual(["url1", "url3"]);
    expect(result.current.isFavorite("url2")).toBe(false);
    expect(mockStorage.removeFavorite).toHaveBeenCalledWith("url2");
  });

  it("should toggle favorite correctly", () => {
    const mockFavorites = ["url1"];
    vi.mocked(mockStorage.getFavorites).mockReturnValue(mockFavorites);

    const { result } = renderHook(() => useFavorites({ storage: mockStorage }));

    act(() => {
      result.current.toggleFavorite("url1");
    });

    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite("url1")).toBe(false);
    expect(mockStorage.removeFavorite).toHaveBeenCalledWith("url1");

    act(() => {
      result.current.toggleFavorite("url2");
    });

    expect(result.current.favorites).toContain("url2");
    expect(result.current.isFavorite("url2")).toBe(true);
    expect(mockStorage.addFavorite).toHaveBeenCalledWith("url2");
  });

  it("should work without storage", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.addFavorite("test-url");
    });

    expect(result.current.favorites).toContain("test-url");
    expect(result.current.isFavorite("test-url")).toBe(true);

    act(() => {
      result.current.removeFavorite("test-url");
    });

    expect(result.current.favorites).not.toContain("test-url");
    expect(result.current.isFavorite("test-url")).toBe(false);
  });

  it("should handle multiple favorites correctly", () => {
    vi.mocked(mockStorage.getFavorites).mockReturnValue([]);

    const { result } = renderHook(() => useFavorites({ storage: mockStorage }));

    act(() => {
      result.current.addFavorite("url1");
    });

    act(() => {
      result.current.addFavorite("url2");
    });

    act(() => {
      result.current.addFavorite("url3");
    });

    expect(result.current.favorites).toEqual(["url1", "url2", "url3"]);

    act(() => {
      result.current.removeFavorite("url2");
    });

    expect(result.current.favorites).toEqual(["url1", "url3"]);
  });
});
