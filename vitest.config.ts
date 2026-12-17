import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Suites such as startup.test.ts spawn several real `git` processes per test;
    // vitest's 5s default times out on a loaded CI runner.
    testTimeout: 20_000,
  },
});
