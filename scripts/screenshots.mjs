import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE || "http://localhost:3001";
const OUT = "docs";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

async function cap(theme) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await ctx.newPage();
  await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/board-${theme}.png` });
  console.log(`✓ board ${theme}`);

  if (theme === "dark") {
    // open the card editor dialog
    await page.getByText("Build the pricing page").click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${OUT}/card-dialog.png` });
    console.log("✓ card dialog");
  }
  await ctx.close();
}

await cap("dark");
await cap("light");
await browser.close();
console.log("Done.");
