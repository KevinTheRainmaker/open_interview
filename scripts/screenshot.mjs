import { chromium } from "playwright";

const url = process.env.SCREENSHOT_URL || "http://localhost:3000/dashboard";
const outPath = process.env.SCREENSHOT_PATH || "./public/readme-screenshot.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.screenshot({ path: outPath, fullPage: true });
await browser.close();

console.log(`Screenshot saved to ${outPath}`);
