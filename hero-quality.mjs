import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const out = process.env.OUT || "shots";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--disable-gpu", "--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
  });
  p.setDefaultTimeout(120000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.goto(process.env.URL || "http://localhost:4173/");
  await p.waitForSelector(".stage[data-settled] canvas", { state: "attached" });
  const snapshot = async (name) => {
    const info = await p
      .locator(".stage canvas")
      .evaluate((c) => [
        c.width,
        c.height,
        Math.round(c.getBoundingClientRect().width),
        Math.round(c.getBoundingClientRect().height),
      ]);
    console.log(name, info);
    await p.screenshot({ path: out + "/" + name + ".png" });
    return info;
  };
  const first = await snapshot("initial");
  const card = await p.locator(".stage canvas").boundingBox();
  await p.mouse.move(card.x + card.width * 0.8, card.y + card.height * 0.48);
  await p.waitForTimeout(1400);
  await p.evaluate(() => scrollTo(0, innerHeight * 1.6));
  await p.waitForTimeout(850);
  await p.evaluate(() => scrollTo(0, 0));
  await p.waitForTimeout(2600);
  const back = await snapshot("return");
  assert.deepEqual(back, first);
  assert.deepEqual(first.slice(0, 2), first.slice(2));
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
