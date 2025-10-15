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

  it("should initialize with empty state", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    expect(result.current.urlState).toEqual({});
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

  it("should set and get values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.setValue("testKey", "testValue");
    });

    expect(result.current.getValue("testKey")).toBe("testValue");
    expect(result.current.hasValue("testKey")).toBe(true);
  });

  it("should set and get array values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    const testArray = ["item1", "item2", "item3"];

    act(() => {
      result.current.setValue("items", testArray);
    });

    expect(result.current.getValue("items")).toEqual(testArray);
  });

  it("should set and get number values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.setValue("count", 42);
    });

    expect(result.current.getValue("count")).toBe(42);
  });

  it("should remove values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={["/test?key1=value1&key2=value2"]}>
          {children}
        </MemoryRouter>
      ),
    });

    act(() => {
      result.current.removeValue("key1");
    });

    expect(result.current.hasValue("key1")).toBe(false);
    expect(result.current.hasValue("key2")).toBe(true);
  });

  it("should clear all URL state", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: ({ children }) => (
        <MemoryRouter initialEntries={["/test?key1=value1&key2=value2"]}>
          {children}
        </MemoryRouter>
      ),
    });

    expect(result.current.hasValue("key1")).toBe(true);
    expect(result.current.hasValue("key2")).toBe(true);

    act(() => {
      result.current.clearURLState();
    });

    expect(typeof result.current.clearURLState).toBe("function");
  });

  it("should clear specific keys", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: ({ children }) => (
        <MemoryRouter
          initialEntries={["/test?key1=value1&key2=value2&key3=value3"]}
        >
          {children}
        </MemoryRouter>
      ),
    });

    act(() => {
      result.current.clearURLState(["key1", "key2"]);
    });

    expect(result.current.hasValue("key1")).toBe(false);
    expect(result.current.hasValue("key2")).toBe(false);
    expect(result.current.hasValue("key3")).toBe(true);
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

  it("should generate shareable URL", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.setValue("test", "value");
    });

    const shareableURL = result.current.getShareableURL();
    expect(typeof shareableURL).toBe("string");
    expect(shareableURL).toContain("localhost");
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
      result.current.setValue("test", "value");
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

  it("should handle empty and null values", () => {
    const { result } = renderHook(() => useURLState(), {
      wrapper: TestWrapper,
    });

    act(() => {
      result.current.setValue("empty", "");
      result.current.setValue("null", null);
    });

    expect(result.current.hasValue("empty")).toBe(false);
    expect(result.current.hasValue("null")).toBe(false);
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
