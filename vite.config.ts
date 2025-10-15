/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
import path from "node:path";
import { fileURLToPath } from "node:url";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
const dirname =
  typeof __dirname !== "undefined"
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(dirname, "./src"),
      "@/features": path.resolve(dirname, "./src/features"),
      "@/shared": path.resolve(dirname, "./src/shared"),
      "@/pages": path.resolve(dirname, "./src/pages"),
      "@/app": path.resolve(dirname, "./src/app"),
      "@/ui": path.resolve(dirname, "./src/shared/ui"),
      "@/lib": path.resolve(dirname, "./src/shared/lib"),
      "@/types": path.resolve(dirname, "./src/shared/types"),
      "@/api": path.resolve(dirname, "./src/shared/api"),
      "@/components": path.resolve(dirname, "./src/shared/ui/components"),
      "@/hooks": path.resolve(dirname, "./src/shared/lib/react-query"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    css: true,
    include: ["src/**/*.{test,spec}.{js,ts,jsx,tsx}"],
    exclude: ["**/*.stories.*", "**/*.story.*", ".storybook/**/*"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/",
        "src/test/",
        "**/*.d.ts",
        "**/*.config.*",
        "dist/",
        ".storybook/",
        "**/*.stories.*",
        "**/*.story.*",
      ],
    },
    projects: [
      {
        plugins: [
          storybookTest({
            configDir: path.join(dirname, ".storybook"),
          }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: "playwright",
            instances: [
              {
                browser: "chromium",
              },
            ],
          },
          setupFiles: [".storybook/vitest.setup.ts"],
        },
      },
    ],
  },
});
