import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@/test/test-utils";
import { ResidentsModal } from "./residents-modal";
import { mockPlanet, mockResidentsData } from "@/test/mock-data";

vi.mock("@/shared/lib/react-query", () => ({
  useResidents: () => ({
    data: mockResidentsData,
    isLoading: false,
    error: null,
  }),
}));

describe("ResidentsModal", () => {
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should not render when modal is closed", () => {
    render(
      <ResidentsModal
        planet={mockPlanet}
        isOpen={false}
        onClose={mockOnClose}
      />
    );

    expect(screen.queryByText("Residents of Tatooine")).not.toBeInTheDocument();
  });

  it("should not render when planet is null", () => {
    render(
      <ResidentsModal planet={null} isOpen={true} onClose={mockOnClose} />
    );

    expect(screen.queryByText("Residents of Tatooine")).not.toBeInTheDocument();
  });

  it("should render modal title with planet name", () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    expect(screen.getByText("Residents of Tatooine")).toBeInTheDocument();
  });

  it("should render close button", () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    const closeButton = screen.getByTestId("close-modal-button");
    expect(closeButton).toBeInTheDocument();
  });

  it("should call onClose when close button is clicked", async () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    const closeButton = screen.getByTestId("close-modal-button");

    await act(async () => {
      fireEvent.click(closeButton);
    });

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("should render share URL button", () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    expect(screen.getByTestId("share-url-button")).toBeInTheDocument();
  });

  it("should render data table with correct columns", async () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByTestId("data-table")).toBeInTheDocument();
    });

    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Mass")).toBeInTheDocument();
    expect(screen.getAllByText("Height")).toHaveLength(2);
    expect(screen.getAllByText("Gender")).toHaveLength(2);
  });

  it("should render residents data in the table", async () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByText("Luke Skywalker")).toBeInTheDocument();
      expect(screen.getByText("Leia Organa")).toBeInTheDocument();
      expect(screen.getByText("C-3PO")).toBeInTheDocument();
    });
  });

  it("should render metrics card with average height and mass", async () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByTestId("metrics-card")).toBeInTheDocument();
      expect(screen.getByText(/Average Height/)).toBeInTheDocument();
      expect(screen.getByText(/Average Mass/)).toBeInTheDocument();
    });
  });

  it("should render gender pie chart", async () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      const genderChartContainer = screen.getByTestId("gender-chart-container");
      expect(genderChartContainer).toBeInTheDocument();
    });
  });

  it("should render height bar chart", async () => {
    render(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      const heightChartContainer = screen.getByTestId("height-chart-container");
      expect(heightChartContainer).toBeInTheDocument();
    });
  });
});
