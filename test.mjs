import { chromium } from "playwright";
import fs from "node:fs";
const out = process.env.OUT || "shots";
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME,
  args: [
    "--disable-gpu",
    "--enable-unsafe-swiftshader",
    ...(process.env.NOGL ? ["--disable-webgl"] : []),
  ],
});
const errors = [];
for (const [width, height] of [
  [1920, 1080],
  [390, 844],
  [1280, 720],
  [1440, 900],
  [1024, 768],
  [768, 1024],
  [360, 800],
]) {
  if (process.env.WIDTH && !process.env.WIDTH.includes(width)) continue;
  const p = await browser.newPage({
    viewport: { width, height },
    reducedMotion: process.env.REDUCE ? "reduce" : "no-preference",
  });
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.goto(process.env.URL || "http://localhost:4173/");
  await p.waitForSelector("#hero", { state: "attached", timeout: 120000 });
  await p.evaluate(async () => {
    for (const i of document.images) i.loading = "eager";
    await document.fonts.ready;
    await Promise.all(
      [...document.images].filter((i) => i.src).map((i) => i.decode()),
    );
  });
  const wait = (t) => p.waitForTimeout(t);
  const shot = async (name, h = height) =>
    h === height
      ? p.screenshot({ path: out + "/" + width + "-" + name + ".png" })
      : p.screenshot({
          path: out + "/" + width + "-" + name + ".png",
          clip: {
            x: 0,
            y: await p.evaluate(
              (name) =>
                Math.round(
                  document.getElementById(name).getBoundingClientRect().top +
                    scrollY,
                ),
              name,
            ),
            width,
            height: h,
          },
          fullPage: true,
        });
  const go = async (sel, offset = 0) =>
    p.evaluate(
      ([s, dy]) =>
        scrollTo(
          0,
          Math.round(
            document.querySelector(s).getBoundingClientRect().top +
              scrollY +
              dy,
          ),
        ),
      [sel, offset],
    );
  await wait(800);
  if (!process.env.NOGL && !process.env.REDUCE)
    await p.waitForSelector(".stage[data-settled]", {
      state: "attached",
      timeout: 120000,
    });
  console.log(
    width,
    await p.evaluate(() => [
      document.documentElement.scrollWidth,
      ...[...document.querySelectorAll("section")].map((e) =>
        Math.round(e.getBoundingClientRect().height),
      ),
      document.querySelectorAll("canvas").length,
    ]),
    errors,
  );
  if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth))
    errors.push("overflow " + width);
  await shot("hero");
  if (width === 1920 && !process.env.NOGL && !process.env.REDUCE) {
    const seal = p.locator(".seal");
    const original = await seal.boundingBox();
    const assertSeal = async () => {
      if (
        !(await seal.isVisible()) ||
        JSON.stringify(await seal.boundingBox()) !== JSON.stringify(original)
      )
        throw Error("Seal moved");
    };
    await p.mouse.move(1360, 590);
    await p.mouse.down();
    await p.mouse.move(520, 510);
    await p.waitForSelector("#hero.dragging", { state: "attached" });
    await wait(1000);
    await assertSeal();
    await shot("drag");
    await p.mouse.up();
    await p.waitForSelector(".stage[data-settled]", {
      state: "attached",
      timeout: 120000,
    });
    await p.locator(".stage button").focus();
    await p.keyboard.press("Enter");
    await p.waitForSelector(".stage[data-settled] button[aria-pressed=true]", {
      state: "attached",
      timeout: 120000,
    });
    await assertSeal();
    await p.keyboard.press("Enter");
  }
  for (const id of ["journal", "pin", "faq", "contacts"]) {
    const h = await p
      .locator("#" + id)
      .evaluate((e) => Math.round(e.getBoundingClientRect().height));
    if (id === "pin" && (await p.locator(".pin-spacer").count()) > 0) {
      for (const i of width === 1920 ? [0, 1, 2, 3, 1] : [2, 0]) {
        await go(
          ".pin-spacer",
          (width < 640 ? 0.6 : width < 1024 ? 0.75 : 1) * height * i,
        );
        await p.waitForFunction(
          (i) =>
            +getComputedStyle(document.querySelectorAll("[data-step]")[i])
              .opacity > 0.995,
          i,
          { timeout: 60000 },
        );
        await wait(700);
        const index = await p.evaluate(() =>
          [...document.querySelectorAll("[data-step]")].findIndex(
            (x) => +getComputedStyle(x).opacity > 0.7,
          ),
        );
        console.log(width, "step", i, index);
        if (index !== i) errors.push("step " + width + " " + i);
        await shot("step" + i);
      }
    } else {
      for (let y = 0; y < h; y += height) {
        await go("#" + id, y);
        await wait(850);
      }
      await go("#" + id);
      await wait(900);
      await shot(id, h);
    }
  }
  await go("#faq");
  for (const i of [1, 2, 3, 4, 4, 0]) {
    const btn = p.locator(".questions button").nth(i);
    await btn.click();
    await wait(285);
    if (
      (await p.locator("[aria-expanded=true]").count()) !==
      ((await btn.getAttribute("aria-expanded")) === "true" ? 1 : 0)
    )
      errors.push("faq");
  }
  await p.close();
}
await browser.close();
console.log("Errors", errors);
if (errors.length) process.exitCode = 1;
