const { baseUrl } = require("./e2e/base-url.cjs");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const pw = require("./e2e/browser.cjs").playwright();
const dir = process.argv[2];
(async () => {
  const browser = await pw.chromium.launch({
    executablePath: require("./e2e/browser.cjs").chromePath(),
    headless: true,
    args: ["--enable-webgl", "--ignore-gpu-blocklist"],
  });
  try {
    const reports = [];
    for (const finish of ["old", "new"]) {
      const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error" && !m.location().url.endsWith("favicon.ico")) errors.push(m.text());
      });
      await p.route("**/city.html*", (r) =>
        r.fulfill({
          body: fs
            .readFileSync(path.join(dir, "city.html"), "utf8")
            .replace(/\/src\/city\/prototype\.js(?:\?[^"']*)?/, "/city/prototype.js"),
          contentType: "text/html",
        }),
      );
      await p.route("**/city/prototype.js*", (r) =>
        r.fulfill({ path: path.join(dir, "prototype.js"), contentType: "text/javascript" }),
      );
      await p.goto(baseUrl() + "/city.html?hour=15&contextFinish=" + finish, { waitUntil: "domcontentloaded" });
      await p.waitForFunction(
        () => window.__quantOffice && __cityFlight.stats.ready && __mindCity.live.mode === "live",
        {},
        { timeout: 120000 },
      );
      await p.locator("#pause").click();
      await p.addStyleTag({
        content: "#panel,#detail,#dock,header,#labels,#hint,#nickHud,#attribution{visibility:hidden!important}",
      });
      const results = [];
      for (const h of [15, 22]) {
        await p.evaluate((h) => __cityTime.set(h), h);
        await p.evaluate(() => __cityNick.enter(-26, 14.2));
        await p.waitForTimeout(650);
        await p.screenshot({ path: path.join(dir, finish + "-street-" + h + ".png") });
        results.push(
          await p.evaluate(() => ({
            hour: __cityTime.hour,
            stats: __mindCity.perf.stats,
            position: __cityNick.stats.camera,
          })),
        );
        await p.evaluate(() => __cityNick.leave());
        await p.waitForTimeout(300);
        await p.screenshot({ path: path.join(dir, finish + "-city-" + h + ".png") });
      }
      const applied = await p.evaluate(() => window.__cityMassing || null);
      if (finish === "new") assert.ok(applied?.contextFacade === true);
      reports.push({ finish, results, applied, errors });
      console.log(JSON.stringify(reports.at(-1)));
      assert.equal(errors.length, 0);
      await p.close();
    }
    fs.writeFileSync(path.join(dir, "materials-report.json"), JSON.stringify(reports, null, 2));
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
