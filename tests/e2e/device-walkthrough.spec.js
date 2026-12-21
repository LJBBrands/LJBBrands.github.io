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
    expect(bounds.navTop).toBeGreaterThan(bounds.headerBottom);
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

test("the folded and unfolded Challenges screenshots stay together at every width", async ({
  page,
}) => {
  for (const width of [390, 820, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#iphone-duo");
    const pair = page.getByRole("group", {
      name: "Challenges screen comparison",
    });
    const images = pair.getByRole("img");
    await expect(images).toHaveCount(2);
    const [cover, inside] = await images.all();
    await expect(cover).toHaveAttribute("src", /challenges-cover-879\.webp$/);
    await expect(inside).toHaveAttribute(
      "src",
      /challenges-inside-1280\.webp$/,
    );
    for (const image of [cover, inside]) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
    const left = await cover.boundingBox();
    const right = await inside.boundingBox();
    if (width === 390) {
      expect(right.y).toBeGreaterThan(left.y);
    } else {
      expect(right.x).toBeGreaterThan(left.x + left.width);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await expect(
      pair.getByRole("link", { name: /Cover Screen/ }),
    ).toHaveAttribute("href", /challenges-cover-879\.webp$/);
    await expect(
      pair.getByRole("link", { name: /Inside Screen/ }),
    ).toHaveAttribute("href", /challenges-inside-1280\.webp$/);
  }
});

test("every existing capture is available from its device chapter", async ({
  page,
}) => {
  await page.goto("/");
  const counts = {
    "iPhone Air": 10,
    "iPhone Duo": 14,
    "iPad Pro": 4,
    "Apple Watch": 4,
  };
  for (const [name] of devices) {
    const section = page.getByRole("region", { name, exact: true });
    const extra = section.getByLabel(`More ${name} screens`, { exact: true });
    await expect(section.getByRole("img")).toHaveCount(
      name === "iPhone Duo" ? 2 : 1,
    );
    await extra.press("Enter");
    const images = section.getByRole("img");
    await expect(images).toHaveCount(counts[name]);
    if (name === "iPhone Duo") {
      for (const [label, asset] of [
        ["Lounges", "lounges"],
        ["Events", "events"],
      ]) {
        const pair = section.getByRole("region", {
          name: `${label} screen comparison`,
        });
        await expect(pair.getByRole("img")).toHaveCount(2);
        await expect(pair.getByRole("img").nth(0)).toHaveAttribute(
          "src",
          new RegExp(`${asset}-cover-879\\.webp$`),
        );
        await expect(pair.getByRole("img").nth(1)).toHaveAttribute(
          "src",
          new RegExp(`${asset}-inside-1280\\.webp$`),
        );
      }
    }
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
    await extra.press("Enter");
    await expect(section.getByRole("img")).toHaveCount(
      name === "iPhone Duo" ? 2 : 1,
    );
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
  await chapter
    .getByLabel("More Apple Watch screens", { exact: true })
    .press("Enter");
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
