const { baseUrl } = require("./e2e/base-url.cjs");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const pw = require("./e2e/browser.cjs").playwright();
const lock = "/tmp/city-look-browser.lock",
  out = "/tmp/city-skyline-preview";
fs.mkdirSync(out, { recursive: true });
(async () => {
  let acquired = false,
    browser;
  try {
    fs.mkdirSync(lock);
    acquired = true;
    browser = await pw.chromium.launch({
      executablePath: require("./e2e/browser.cjs").chromePath(),
      headless: true,
      args: ["--enable-webgl", "--ignore-gpu-blocklist"],
    });
    const p = await browser.newPage({ viewport: { width: 1460, height: 820 }, deviceScaleFactor: 1 });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error" && !m.location().url.endsWith("favicon.ico")) {
        errors.push(m.text().slice(0, 1000));
        console.log(m.text().slice(0, 1000));
      }
    });
    await p.goto(baseUrl() + "/city-look-skyline.html?rooftop=1&hour=22", { waitUntil: "domcontentloaded" });
    await p.waitForFunction(() => window.__look?.skyline?.stats?.meshes > 0, {}, { timeout: 120000 });
    await p.waitForTimeout(500);
    await p.screenshot({ path: out + "/midtown.png" });
    const on = await p.evaluate(() => ({ sky: __look.skyline.stats, render: __mindCity.perf.stats }));
    await p.evaluate(() => __look.skyline.setEnabled(false));
    await p.waitForTimeout(300);
    await p.screenshot({ path: out + "/before.png" });
    const off = await p.evaluate(() => __mindCity.perf.stats);
    await p.evaluate(() => __look.skyline.setEnabled(true));
    await p.getByRole("button", { name: "Downtown", exact: true }).click();
    await p.waitForTimeout(400);
    await p.screenshot({ path: out + "/downtown.png" });
    const report = { on, off, errors };
    console.log(JSON.stringify(report));
    fs.writeFileSync(out + "/report.json", JSON.stringify(report, null, 2));
    assert.equal(errors.length, 0);
    assert.equal(on.render.calls, off.calls);
    assert.equal(on.render.triangles, off.triangles);
  } finally {
    await browser?.close();
    if (acquired) fs.rmdirSync(lock);
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
