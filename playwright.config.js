import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;
const runVisual = Boolean(process.env.CI) || process.platform === "linux";

export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.js",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  snapshotPathTemplate: "{testDir}/visual/__screenshots__/{arg}{ext}",
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: "node scripts/serve.mjs",
    url: `http://localhost:${PORT}/tests/fixtures/harness.css`,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    ...["chromium", "firefox", "webkit"].map((name) => ({
      name,
      testIgnore: "visual/**",
      use: {
        ...devices[
          {
            chromium: "Desktop Chrome",
            firefox: "Desktop Firefox",
            webkit: "Desktop Safari",
          }[name]
        ],
      },
    })),
    ...(runVisual
      ? [
          {
            name: "visual",
            testMatch: "visual/**/*.spec.js",
            use: { ...devices["Desktop Chrome"] },
          },
        ]
      : []),
  ],
});
