import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor, fireEvent, act } from "@/test/test-utils";
import { DashboardPage } from "./dashboard-page";
import { mockPlanetsData, mockResidentsData } from "@/test/mock-data";

vi.mock("@/shared/lib/react-query", () => ({
  useAllPlanets: () => ({
    data: mockPlanetsData,
    isLoading: false,
    error: null,
  }),
  useResidents: () => ({
    data: mockResidentsData,
    isLoading: false,
    error: null,
  }),
}));

describe("DashboardPage", () => {
  it("should render the main dashboard layout", async () => {
    render(<DashboardPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getAllByText("Tatooine")).toHaveLength(2);
      expect(screen.getAllByText("Alderaan")).toHaveLength(2);
    });
  });

  it("should render Header component", () => {
    render(<DashboardPage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByAltText("Star Wars Logo")).toBeInTheDocument();
    expect(screen.getByTitle("Copy shareable URL")).toBeInTheDocument();
    expect(screen.getByLabelText("Select Language")).toBeInTheDocument();
  });

  it("should render Footer component", () => {
    render(<DashboardPage />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByText("May the Force be with you")).toBeInTheDocument();
  });

  it("should open residents modal when clicking on a planet", async () => {
    render(<DashboardPage />);

    await waitFor(() => {
      expect(screen.getAllByText("Tatooine")).toHaveLength(2);
    });

    const tatooineRows = screen.getAllByText("Tatooine");
    const tatooineRow = tatooineRows[0];

    await act(async () => {
      fireEvent.click(tatooineRow);
    });

    await waitFor(() => {
      expect(screen.getAllByText("Luke Skywalker")).toHaveLength(2);
      expect(screen.getAllByText("Leia Organa")).toHaveLength(2);
    });
  });

  it("should close modal when close button is clicked", async () => {
    render(<DashboardPage />);

    await waitFor(() => {
      expect(screen.getAllByText("Tatooine")).toHaveLength(2);
    });

    const tatooineRows = screen.getAllByText("Tatooine");
    const tatooineRow = tatooineRows[0];

    await act(async () => {
      fireEvent.click(tatooineRow);
    });

    await waitFor(() => {
      expect(screen.getAllByText("Luke Skywalker")).toHaveLength(2);
    });

    const closeButton = screen.getByTestId("close-modal-button");

    await act(async () => {
      fireEvent.click(closeButton);
    });

    await waitFor(() => {
      expect(screen.queryByText("Luke Skywalker")).not.toBeInTheDocument();
    });
  });
});
