import { expect, test } from "@playwright/test";

const devices = [
  ["iPhone Air", "iphone-air"],
  ["iPhone Duo", "iphone-duo"],
  ["iPad Pro", "ipad-pro"],
  ["Apple Watch", "apple-watch"],
];

test("scrolling through the four device sections updates the sticky navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Explore by device" });
  await expect(nav.getByRole("link")).toHaveText(devices.map(([name]) => name));

  for (const [name, id] of devices) {
    const section = page.getByRole("region", { name, exact: true });
    await expect(section).toBeVisible();
    await section.evaluate((element) => element.scrollIntoView());
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute(
      "aria-current",
      "location",
    );
    const bounds = await page.evaluate((sectionId) => {
      const nav = document.querySelector(".device-picker");
      return {
        headerBottom: document
          .querySelector(".site-header")
          .getBoundingClientRect().bottom,
        navTop: nav.getBoundingClientRect().top,
        navBottom: nav.getBoundingClientRect().bottom,
        sectionTop: document.getElementById(sectionId).getBoundingClientRect()
          .top,
      };
    }, id);
    expect(bounds.navTop).toBeGreaterThanOrEqual(bounds.headerBottom);
    expect(bounds.sectionTop).toBeGreaterThanOrEqual(bounds.navBottom);
  }

  await nav
    .getByRole("link", { name: "iPhone Air", exact: true })
    .press("Enter");
  await expect(page).toHaveURL(/#iphone-air$/);
  await expect(
    nav.getByRole("link", { name: "iPhone Air", exact: true }),
  ).toHaveAttribute("aria-current", "location");
});

test("Challenges, Lounges, and Events comparisons are visible in the Duo scroll", async ({
  page,
}) => {
  for (const width of [390, 820, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#iphone-duo");
    const chapter = page.getByRole("region", {
      name: "iPhone Duo",
      exact: true,
    });
    const extra = chapter.locator("details");
    await expect(extra).not.toHaveAttribute("open");
    let lastBottom = 0;
    for (const [label, asset] of [
      ["Challenges", "challenges"],
      ["Lounges", "lounges"],
      ["Events", "events"],
    ]) {
      const pair = chapter.getByRole("region", {
        name: `${label} screen comparison`,
      });
      await expect(pair.getByRole("img")).toHaveCount(2);
      const [cover, inside] = await pair.getByRole("img").all();
      for (const [image, screen, size] of [
        [cover, "Cover Screen", "cover-879"],
        [inside, "Inside Screen", "inside-1280"],
      ]) {
        const path = new RegExp(
          `iphone-duo-official-2026-12-21/${asset}-${size}\\.webp$`,
        );
        await expect(image).toHaveAttribute("src", path);
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            image.evaluate((el) => el.complete && el.naturalWidth > 0),
          )
          .toBe(true);
        await expect(
          pair.getByRole("link", { name: new RegExp(screen) }),
        ).toHaveAttribute("href", path);
      }
      const [left, right] = await Promise.all([
        cover.boundingBox(),
        inside.boundingBox(),
      ]);
      if (width === 390) {
        expect(right.y).toBeGreaterThan(left.y + left.height);
      } else {
        expect(right.x).toBeGreaterThan(left.x + left.width);
      }
      const { top, bottom } = await pair.evaluate((el) => ({
        top: el.getBoundingClientRect().top + window.scrollY,
        bottom: el.getBoundingClientRect().bottom + window.scrollY,
      }));
      expect(top).toBeGreaterThanOrEqual(lastBottom);
      lastBottom = bottom;
    }
    expect(
      await extra.evaluate(
        (el) => el.getBoundingClientRect().top + window.scrollY,
      ),
    ).toBeGreaterThan(lastBottom);
    await chapter
      .getByLabel("More iPhone Duo screens", { exact: true })
      .press("Enter");
    const otherInsideScreen = chapter
      .getByRole("region", { name: "Home screen comparison" })
      .locator('img[src$="home-inside-1280.webp"]');
    const reference = await otherInsideScreen.boundingBox();
    let previousBottom = Number.NEGATIVE_INFINITY;
    for (const asset of ["studio", "studio-colors"]) {
      const studioImage = chapter.locator(
        `img[src$="/${asset}-inside-1280.webp"]`,
      );
      await expect(studioImage).toBeVisible();
      const studio = await studioImage.boundingBox();
      expect(studio.width).toBeCloseTo(reference.width, 0);
      expect(studio.y).toBeGreaterThan(previousBottom);
      previousBottom = studio.y + studio.height;
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

test("every existing capture is available from its device chapter", async ({
  page,
}) => {
  await page.goto("/");
  const counts = {
    "iPhone Air": [2, 9],
    "iPhone Duo": [6, 14],
    "iPad Pro": [1, 4],
    "Apple Watch": [4, 4],
  };
  for (const [name] of devices) {
    const [featured, total] = counts[name];
    const section = page.getByRole("region", { name, exact: true });
    const extra = section.getByLabel(`More ${name} screens`, { exact: true });
    await expect(section.getByRole("img")).toHaveCount(featured);
    if (featured !== total) await extra.press("Enter");

    const images = section.getByRole("img");
    await expect(images).toHaveCount(total);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
    if (featured !== total) await extra.press("Enter");
    await expect(section.getByRole("img")).toHaveCount(featured);
  }
});

test("all four Apple Watch captures use the official Ultra 4 frame", async ({
  page,
}) => {
  await page.goto("/#apple-watch");
  const chapter = page.getByRole("region", {
    name: "Apple Watch",
    exact: true,
  });
  for (const name of ["home", "presence", "notifications", "pings"]) {
    const image = chapter.locator(`img[src$="/${name}-620.webp"]`);
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute(
      "src",
      new RegExp(`apple-watch-ultra-4-2026-12-21/${name}-620\\.webp$`),
    );
    await expect(image).toHaveAttribute("width", "620");
    await expect(image).toHaveAttribute("height", "940");
    await expect
      .poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }
});
