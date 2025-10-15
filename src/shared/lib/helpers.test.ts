import { describe, it, expect } from "vitest";
import { formatPopulation } from "./helpers";

describe("formatPopulation", () => {
  describe("unknown population handling", () => {
    it("should return 'Unknown' for 'unknown' string", () => {
      expect(formatPopulation("unknown")).toBe("Unknown");
    });

    it("should return 'Unknown' for 'Unknown' string", () => {
      expect(formatPopulation("Unknown")).toBe("Unknown");
    });

    it("should return 'Unknown' for 'UNKNOWN' string", () => {
      expect(formatPopulation("UNKNOWN")).toBe("Unknown");
    });

    it("should return 'Unknown' for non-string values", () => {
      expect(formatPopulation(null as unknown as string)).toBe("Unknown");
      expect(formatPopulation(undefined as unknown as string)).toBe("Unknown");
      expect(formatPopulation(123 as unknown as string)).toBe("Unknown");
    });

    it("should return '0' for empty string", () => {
      expect(formatPopulation("")).toBe("0");
    });
  });

  describe("number parsing", () => {
    it("should parse simple numbers", () => {
      expect(formatPopulation("1000")).toBe("1.0K");
      expect(formatPopulation("5000")).toBe("5.0K");
      expect(formatPopulation("10000")).toBe("10.0K");
    });

    it("should parse numbers with commas", () => {
      expect(formatPopulation("1,000")).toBe("1.0K");
      expect(formatPopulation("1,000,000")).toBe("1.0M");
      expect(formatPopulation("1,000,000,000")).toBe("1.0B");
      expect(formatPopulation("2,500,000")).toBe("2.5M");
    });

    it("should parse large numbers with multiple commas", () => {
      expect(formatPopulation("12,345,678")).toBe("12.3M");
      expect(formatPopulation("1,234,567,890")).toBe("1.2B");
    });

    it("should handle invalid number strings", () => {
      expect(formatPopulation("not-a-number")).toBe("0");
      expect(formatPopulation("abc123")).toBe("0");
      expect(formatPopulation("123abc")).toBe("123");
    });

    it("should handle mixed valid and invalid characters", () => {
      expect(formatPopulation("1,2a3,4")).toBe("12");
    });
  });

  describe("number formatting with suffixes", () => {
    describe("thousands (K)", () => {
      it("should format numbers >= 1000 with K suffix", () => {
        expect(formatPopulation("1000")).toBe("1.0K");
        expect(formatPopulation("1500")).toBe("1.5K");
        expect(formatPopulation("9999")).toBe("10.0K");
        expect(formatPopulation("50000")).toBe("50.0K");
        expect(formatPopulation("999999")).toBe("1000.0K");
      });
    });

    describe("millions (M)", () => {
      it("should format numbers >= 1,000,000 with M suffix", () => {
        expect(formatPopulation("1000000")).toBe("1.0M");
        expect(formatPopulation("1500000")).toBe("1.5M");
        expect(formatPopulation("25000000")).toBe("25.0M");
        expect(formatPopulation("999999999")).toBe("1000.0M");
      });
    });

    describe("billions (B)", () => {
      it("should format numbers >= 1,000,000,000 with B suffix", () => {
        expect(formatPopulation("1000000000")).toBe("1.0B");
        expect(formatPopulation("1500000000")).toBe("1.5B");
        expect(formatPopulation("25000000000")).toBe("25.0B");
      });
    });

    describe("numbers below 1000", () => {
      it("should format numbers < 1000 without suffix", () => {
        expect(formatPopulation("0")).toBe("0");
        expect(formatPopulation("1")).toBe("1");
        expect(formatPopulation("100")).toBe("100");
        expect(formatPopulation("999")).toBe("999");
      });
    });
  });

  describe("decimal precision", () => {
    it("should format with 1 decimal place for suffix values", () => {
      expect(formatPopulation("1100")).toBe("1.1K");
      expect(formatPopulation("1500000")).toBe("1.5M");
      expect(formatPopulation("1500000000")).toBe("1.5B");
    });

    it("should handle whole numbers with .0 suffix", () => {
      expect(formatPopulation("2000")).toBe("2.0K");
      expect(formatPopulation("2000000")).toBe("2.0M");
      expect(formatPopulation("2000000000")).toBe("2.0B");
    });
  });

  describe("edge cases", () => {
    it("should handle very large numbers", () => {
      expect(formatPopulation("999999999999")).toBe("1000.0B");
      expect(formatPopulation("1000000000000")).toBe("1000.0B");
    });

    it("should handle negative numbers", () => {
      expect(formatPopulation("-1000")).toBe("-1000");
      expect(formatPopulation("-1000000")).toBe("-1000000");
    });

    it("should handle zero", () => {
      expect(formatPopulation("0")).toBe("0");
    });

    it("should handle floating point input (parsed as integer)", () => {
      expect(formatPopulation("1000.5")).toBe("1.0K");
      expect(formatPopulation("1000000.7")).toBe("1.0M");
    });
  });

  describe("real-world examples", () => {
    it("should format typical planet populations", () => {
      // Tatooine-like desert planet
      expect(formatPopulation("200000")).toBe("200.0K");

      // Coruscant-like city planet
      expect(formatPopulation("1000000000000")).toBe("1000.0B");

      // Alderaan-like populated planet
      expect(formatPopulation("2000000000")).toBe("2.0B");

      // Dagobah-like uninhabited planet
      expect(formatPopulation("unknown")).toBe("Unknown");

      // Kamino-like water planet
      expect(formatPopulation("1000000000")).toBe("1.0B");
    });

    it("should handle various comma formats", () => {
      expect(formatPopulation("1,234,567,890")).toBe("1.2B");
      expect(formatPopulation("123,456,789")).toBe("123.5M");
      expect(formatPopulation("12,345,678")).toBe("12.3M");
      expect(formatPopulation("1,234,567")).toBe("1.2M");
    });
  });

  describe("performance and consistency", () => {
    it("should handle the same input consistently", () => {
      const input = "1234567";
      const result1 = formatPopulation(input);
      const result2 = formatPopulation(input);
      expect(result1).toBe(result2);
      expect(result1).toBe("1.2M");
    });

    it("should handle multiple calls with different inputs", () => {
      const inputs = [
        "unknown",
        "1000",
        "1,000,000",
        "1,000,000,000",
        "not-a-number",
      ];

      const results = inputs.map(formatPopulation);

      expect(results).toEqual(["Unknown", "1.0K", "1.0M", "1.0B", "0"]);
    });
  });
});
