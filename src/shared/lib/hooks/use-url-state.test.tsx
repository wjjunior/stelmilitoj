import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useURLState } from "./use-url-state";
import { MemoryRouter } from "react-router-dom";

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <MemoryRouter initialEntries={["/test"]}>{children}</MemoryRouter>
);

describe("useURLState", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should initialize with available methods", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    expect(typeof result.current.updateURLState).toBe("function");
    expect(typeof result.current.getValue).toBe("function");
    expect(typeof result.current.copyShareableURL).toBe("function");
  });

  it("should parse simple string values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={["/test?name=John&city=NewYork"]}>
          {children}
        </MemoryRouter>
      ),
    });

    expect(result.current.getValue("name")).toBe("John");
    expect(result.current.getValue("city")).toBe("NewYork");
  });

  it("should parse numbers when parseNumbers is true", () => {
    const { result } = renderHook(() => useURLState({ parseNumbers: true }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={["/test?count=42&price=19.99"]}>
          {children}
        </MemoryRouter>
      ),
    });

    expect(result.current.getValue("count")).toBe(42);
    expect(result.current.getValue("price")).toBe(19.99);
  });

  it("should parse arrays when parseArrays is true", () => {
    const { result } = renderHook(() => useURLState({ parseArrays: true }), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={["/test?tags=react,vue,angular"]}>
          {children}
        </MemoryRouter>
      ),
    });

    expect(result.current.getValue("tags")).toEqual([
      "react",
      "vue",
      "angular",
    ]);
  });

  it("should use custom array separator", () => {
    const { result } = renderHook(
      () => useURLState({ parseArrays: true, arraySeparator: ";" }),
      {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["/test?items=item1;item2;item3"]}>
            {children}
          </MemoryRouter>
        ),
      }
    );

    expect(result.current.getValue("items")).toEqual([
      "item1",
      "item2",
      "item3",
    ]);
  });

  it("should update and get values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.updateURLState({ testKey: "testValue" });
    });

    expect(result.current.getValue("testKey")).toBe("testValue");
  });

  it("should update and get array values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    const testArray = ["item1", "item2", "item3"];

    act(() => {
      result.current.updateURLState({ items: testArray });
    });

    expect(result.current.getValue("items")).toEqual(testArray);
  });

  it("should update and get number values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.updateURLState({ count: 42 });
    });

    expect(result.current.getValue("count")).toBe(42);
  });

  it("should update URL state with nested objects", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.updateURLState({
        user: { name: "John", age: 30 },
        settings: { theme: "dark" },
      });
    });

    expect(result.current.getValue("user.name")).toBe("John");
    expect(result.current.getValue("user.age")).toBe(30);
    expect(result.current.getValue("settings.theme")).toBe("dark");
  });

  it("should copy shareable URL to clipboard", async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: {
        writeText: mockWriteText,
      },
    });

    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.updateURLState({ test: "value" });
    });

    const success = await result.current.copyShareableURL();

    expect(success).toBe(true);
    expect(mockWriteText).toHaveBeenCalled();
  });

  it("should handle clipboard copy failure", async () => {
    const mockWriteText = vi
      .fn()
      .mockRejectedValue(new Error("Clipboard error"));
    Object.assign(navigator, {
      clipboard: {
        writeText: mockWriteText,
      },
    });

    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    const success = await result.current.copyShareableURL();

    expect(success).toBe(false);
  });

  it("should work with default configuration", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={["/test?count=10&items=a,b,c"]}>
          {children}
        </MemoryRouter>
      ),
    });

    expect(result.current.getValue("count")).toBe(10);
    expect(result.current.getValue("items")).toEqual(["a", "b", "c"]);
  });
});
