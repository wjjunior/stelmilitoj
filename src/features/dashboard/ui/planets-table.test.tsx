import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@/test/test-utils";
import { PlanetsTable } from "./planets-table";
import { mockPlanetsData } from "@/test/mock-data";

vi.mock("@/shared/lib", () => ({
  useAllPlanets: vi.fn(() => ({
    data: mockPlanetsData,
    isLoading: false,
    error: null,
  })),
  useFavorites: vi.fn(() => ({
    isFavorite: vi.fn((url: string) => url === mockPlanetsData[0].url),
    toggleFavorite: vi.fn(),
  })),
  formatPopulation: vi.fn((population: string) => {
    if (population === "unknown") return "Unknown";
    if (population === "200000") return "200.0K";
    return population;
  }),
  PAGINATION: {
    DEFAULT_PAGE: 1,
    ITEMS_PER_PAGE: 10,
    DEFAULT_MAX_VISIBLE_PAGES: 5,
  },
  LocalStorageFavoritesStorage: vi.fn(),
}));

vi.mock("@/shared/lib/hooks/use-url-state", () => ({
  useURLState: () => ({
    updateURLState: vi.fn(),
    getValue: vi.fn((key: string) => {
      if (key === "page") return 1;
      if (key === "filters.climate") return [];
      if (key === "filters.terrain") return [];
      if (key === "sort.field") return undefined;
      if (key === "sort.direction") return undefined;
      return undefined;
    }),
  }),
}));

describe("PlanetsTable", () => {
  const mockOnPlanetClick = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render the planets table with title", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getByTestId("data-table")).toBeInTheDocument();
    });

    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });

  it("should render planets data in the table", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getAllByText("Tatooine")).toHaveLength(2);
      expect(screen.getAllByText("Alderaan")).toHaveLength(2);
    });
  });

  it("should render table body with data", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      const tableBody = document.querySelector("tbody");
      expect(tableBody).toBeInTheDocument();
      expect(tableBody?.children.length).toBeGreaterThan(0);
    });
  });

  it("should render table columns correctly", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getAllByText("Name")).toHaveLength(3);
      expect(screen.getAllByText("Climate")).toHaveLength(2);
      expect(screen.getAllByText("Terrain")).toHaveLength(2);
      expect(screen.getByText("Population")).toBeInTheDocument();
      expect(screen.getByText("Diameter")).toBeInTheDocument();
      expect(screen.getByText("Residents")).toBeInTheDocument();
    });
  });

  it("should render favorite stars for planets", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      const favoriteButtons = screen.getAllByRole("button", {
        name: /favorites/i,
      });
      expect(favoriteButtons).toHaveLength(mockPlanetsData.length);
    });
  });

  it("should call onPlanetClick when a planet row is clicked", async () => {
    render(<PlanetsTable onPlanetClick={mockOnPlanetClick} />);

    await waitFor(() => {
      expect(screen.getAllByText("Tatooine")).toHaveLength(2);
    });

    const tatooineRows = screen.getAllByText("Tatooine");
    const tatooineRow = tatooineRows[0];

    await act(async () => {
      fireEvent.click(tatooineRow);
    });

    expect(mockOnPlanetClick).toHaveBeenCalledTimes(1);
    expect(mockOnPlanetClick).toHaveBeenCalledWith(mockPlanetsData[0]);
  });

  it("should render filters for climate and terrain", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getAllByText("Climate")).toHaveLength(2);
      expect(screen.getAllByText("Terrain")).toHaveLength(2);
    });
  });

  it("should render population with proper formatting", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getAllByText("200.0K")).toHaveLength(2);
      expect(screen.getAllByText("2000000000")).toHaveLength(2);
    });
  });

  it("should render diameter with proper formatting", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getAllByText("10.465 km")).toHaveLength(2);
      expect(screen.getAllByText("12.500 km")).toHaveLength(2);
    });
  });

  it("should render residents count", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getAllByText("2 known")).toHaveLength(2);
      expect(screen.getAllByText("1 known")).toHaveLength(2);
    });
  });

  it("should render pagination", async () => {
    render(<PlanetsTable />);

    await waitFor(() => {
      expect(screen.getByText(/showing/i)).toBeInTheDocument();
    });
  });

  it("should not call onPlanetClick when favorite button is clicked", async () => {
    render(<PlanetsTable onPlanetClick={mockOnPlanetClick} />);

    await waitFor(() => {
      expect(screen.getAllByText("Tatooine")).toHaveLength(2);
    });

    const favoriteButton = screen.getAllByRole("button", {
      name: /favorites/i,
    })[0];

    await act(async () => {
      fireEvent.click(favoriteButton);
    });

    expect(mockOnPlanetClick).not.toHaveBeenCalled();
  });
});
