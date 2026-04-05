const { defineConfig, devices } = require('@playwright/test');
// Import Playwright configuration tools

module.exports = defineConfig({
  testDir: './tests',
  // Where your test files are located

  workers: 1,
  // Run one test at a time

  use: {
    screenshot: 'only-on-failure',
    // Take screenshot only when test fails
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      // Run tests in Chrome browser
    },
  ],

  reporter: 'html',
  // Generate HTML report after tests
});