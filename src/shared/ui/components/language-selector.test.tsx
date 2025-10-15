import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@/test/test-utils";
import { LanguageSelector } from "./language-selector";

const mockChangeLanguage = vi.fn();
const mockT = vi.fn((key: string) => key);

vi.mock("react-i18next", async () => {
  const actual = await vi.importActual("react-i18next");
  return {
    ...actual,
    useTranslation: () => ({
      i18n: {
        language: "en",
        changeLanguage: mockChangeLanguage,
      },
      t: mockT,
    }),
  };
});

describe("LanguageSelector", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render the language selector button", () => {
    render(<LanguageSelector />);

    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "language.select");
  });

  it("should display the current language flag", () => {
    render(<LanguageSelector />);

    expect(screen.getByText("🇺🇸")).toBeInTheDocument();
  });

  it("should open dropdown when clicked", () => {
    render(<LanguageSelector />);

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(screen.getByText("English")).toBeInTheDocument();
    expect(screen.getByText("Português")).toBeInTheDocument();
    expect(screen.getByText("Español")).toBeInTheDocument();
  });

  it("should change language when a language option is clicked", () => {
    render(<LanguageSelector />);

    const button = screen.getByRole("button");
    fireEvent.click(button);

    const portugueseOption = screen.getByText("Português");
    fireEvent.click(portugueseOption);

    expect(mockChangeLanguage).toHaveBeenCalledWith("pt-BR");
  });

  it("should close dropdown when clicking outside", () => {
    render(<LanguageSelector />);

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(screen.getByText("English")).toBeInTheDocument();

    const overlay = document.querySelector('[class*="fixed inset-0"]');
    if (overlay) {
      fireEvent.click(overlay);
    }

    expect(screen.queryByText("English")).not.toBeInTheDocument();
  });

  it("should show current language as selected", () => {
    render(<LanguageSelector />);

    const button = screen.getByRole("button");
    fireEvent.click(button);

    const englishOption = screen.getByText("English");
    expect(englishOption.closest("button")).toHaveClass(
      "bg-slate-700",
      "text-yellow-400"
    );
  });
});
