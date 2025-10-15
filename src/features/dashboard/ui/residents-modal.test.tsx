import { describe, it, expect, vi, beforeEach } from "vitest";
import { Suspense } from "react";
import { render, screen, fireEvent, waitFor, act } from "@/test/test-utils";
import { ResidentsModal } from "./residents-modal";
import { mockPlanet, mockResidentsData } from "@/test/mock-data";

const renderWithSuspense = (component: React.ReactElement) => {
  return render(
    <Suspense fallback={<div data-testid="loading-fallback">Loading...</div>}>
      {component}
    </Suspense>
  );
};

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

  it("should render modal title with planet name", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByText("Residents of Tatooine")).toBeInTheDocument();
    });
  });

  it("should render close button", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      const closeButton = screen.getByTestId("close-modal-button");
      expect(closeButton).toBeInTheDocument();
    });
  });

  it("should call onClose when close button is clicked", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      const closeButton = screen.getByTestId("close-modal-button");
      expect(closeButton).toBeInTheDocument();
    });

    const closeButton = screen.getByTestId("close-modal-button");

    await act(async () => {
      fireEvent.click(closeButton);
    });

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("should render share URL button", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByTestId("share-url-button")).toBeInTheDocument();
    });
  });

  it("should render data table with correct columns", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByTestId("data-table")).toBeInTheDocument();
    });

    expect(screen.getAllByText("Name")).toHaveLength(4);
    expect(screen.getAllByText("Mass")).toHaveLength(1);
    expect(screen.getAllByText("Height")).toHaveLength(2);
    expect(screen.getAllByText("Gender")).toHaveLength(2);
  });

  it("should render residents data in the table", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getAllByText("Luke Skywalker")).toHaveLength(2);
      expect(screen.getAllByText("Leia Organa")).toHaveLength(2);
      expect(screen.getAllByText("C-3PO")).toHaveLength(2);
    });
  });

  it("should render metrics card with average height and mass", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      expect(screen.getByTestId("metrics-card")).toBeInTheDocument();
      expect(screen.getByText(/Average Height/)).toBeInTheDocument();
      expect(screen.getByText(/Average Mass/)).toBeInTheDocument();
    });
  });

  it("should render gender pie chart", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      const genderChartContainer = screen.getByTestId("gender-chart-container");
      expect(genderChartContainer).toBeInTheDocument();
    });
  });

  it("should render height bar chart", async () => {
    renderWithSuspense(
      <ResidentsModal planet={mockPlanet} isOpen={true} onClose={mockOnClose} />
    );

    await waitFor(() => {
      const heightChartContainer = screen.getByTestId("height-chart-container");
      expect(heightChartContainer).toBeInTheDocument();
    });
  });
});
