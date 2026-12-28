import { chromium } from "playwright";

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-webgl", "--enable-unsafe-swiftshader"]
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
try {
  await page.goto("http://127.0.0.1:8000/?autotest=1", { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForSelector("#startBtn");
  await page.selectOption("#lapSelect", "1");
  await page.click("#startBtn");
  try {
    await page.waitForFunction(
      () => !document.querySelector("#finish").classList.contains("hidden"),
      undefined,
      { timeout: 120000 }
    );
  } catch (error) {
    const state = await page.evaluate(() => {
      const g = window.__apexGame, p = g?.player;
      return p ? { lap: p.lap, progress: p.progress, speed: Math.hypot(p.vx,p.vz), x:p.x, z:p.z, raceTime:g.raceTime } : null;
    });
    console.error("Race did not finish; state:", JSON.stringify(state));
    console.error("Browser errors:", errors.join(" | "));
    throw error;
  }
  const title = await page.locator("#finishTitle").textContent();
  const time = await page.locator("#finishTime").textContent();
  if (!title?.includes("RACE COMPLETE")) throw new Error("Finish panel did not report race completion");
  if (!time || time === "00:00.000") throw new Error("Race finish time was not recorded");
  if (errors.length) throw new Error("Browser errors: " + errors.join(" | "));
  console.log("PASS: one-lap AI-driven race completed; finish time " + time.trim());
} finally {
  await browser.close();
}
