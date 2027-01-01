import { defineConfig, devices } from '@playwright/test';
import { readFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync('qa.config.json', 'utf8'));
const DEV_PORT = 5173;
// BASE_URL is set by scripts/gate.mjs --final (production preview). Otherwise the dev server is used.
// baseURL ends with the GitHub Pages basePath; tests use relative paths ('', 'kontaktai.html').
const baseURL = process.env.BASE_URL || new URL(cfg.basePath || '/', `http://127.0.0.1:${DEV_PORT}`).href;

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 0,
  workers: 1, // one browser at a time: parallel browsers ran this computer out of memory (gotchas.md, Tooling)
  forbidOnly: true,
  reporter: [['line']],
  outputDir: '.qa/test-results',
  use: { baseURL, locale: 'lt-LT', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    // Safari engine on an iPhone profile. Runs in gate:final and `npm run test:webkit`; the checkpoint gate skips it.
    { name: 'webkit', use: { ...devices['iPhone 15'] } },
    // Šiame kompiuteryje įdiegtas „Firefox“ (Playwright versija čia nepasileidžia). Leidžiama atskirai: --project=firefox
    { name: 'firefox', use: { browserName: 'firefox', channel: 'moz-firefox', viewport: { width: 1440, height: 900 } } },
  ],
  webServer: process.env.BASE_URL ? undefined : { command: 'node scripts/serve.mjs dist 5173', url: baseURL, reuseExistingServer: true, timeout: 60_000 },
});
