import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const out = process.env.OUT || "shots";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--disable-webgl", "--disable-gpu"],
});
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 720 },
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const url = process.env.URL || "http://localhost:4173";
  let time = 0,
    count = 0;
  await p.route("https://t.me/**", async (route) => {
    assert.equal(route.request().url(), "https://t.me/black2bank");
    time = Date.now();
    count++;
    await route.fulfill({ status: 200, body: "Telegram mock" });
  });
  await p.goto(url);
  await p.waitForSelector(".pin-spacer", { state: "attached" });
  await p.locator(".ticket").screenshot({ path: out + "/ticket.png" });
  for (const side of [".paper", ".stub", "keyboard"]) {
    const start = Date.now();
    if (side === "keyboard") await p.locator(".ticket").press("Enter");
    else await p.locator(".ticket " + side).tap();
    await p.waitForURL("https://t.me/**", { timeout: 15000 });
    console.log(side, "ms", time - start);
    assert(time - start >= 500);
    await p.goBack();
    await p.waitForSelector(".pin-spacer", { state: "attached" });
  }
  assert.equal(count, 3);
  for (const [width, height] of [
    [390, 720],
    [844, 390],
    [768, 900],
    [360, 640],
    [390, 844],
    [768, 1024],
    [1366, 650],
    [1920, 1080],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(500);
    const start = await p
      .locator(".pin-spacer")
      .evaluate((e) => e.getBoundingClientRect().top + scrollY);
    for (const i of [0, 1, 2, 3, 0]) {
      await p.evaluate(
        (y) => scrollTo(0, y),
        start + height * i * (width < 640 ? 0.6 : width < 1024 ? 0.75 : 1),
      );
      await p.waitForFunction(
        (i) =>
          +getComputedStyle(document.querySelectorAll("[data-step]")[i])
            .opacity > 0.99,
        i,
        { timeout: 10000 },
      );
      await p.waitForTimeout(300);
      const visible = await p.evaluate(
        () =>
          [...document.querySelectorAll("[data-step]")].filter(
            (e) =>
              getComputedStyle(e).visibility === "visible" &&
              +getComputedStyle(e).opacity > 0.02,
          ).length,
      );
      assert.equal(visible, 1);
      if (i === 3) {
        await p.screenshot({ path: out + "/" + width + "x" + height + ".png" });
        const rects = await p.evaluate(() =>
          [".apply>a", ".panels article:last-child", ".progress"].map((s) => {
            const r = document.querySelector(s).getBoundingClientRect();
            return [r.top, r.bottom, r.right].map(Math.round);
          }),
        );
        console.log(width, height, rects);
        for (const [top, bottom, right] of rects)
          assert(top >= -1 && bottom <= height + 1 && right <= width + 1);
      }
    }
    await p.evaluate(() => scrollTo(0, 0));
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
