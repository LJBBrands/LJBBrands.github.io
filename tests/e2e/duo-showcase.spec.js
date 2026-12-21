import { expect, test } from "@playwright/test";

test("keeps device selections independent and shows captured views", async ({
  page,
}) => {
  await page.goto("/");
  const devices = page.getByRole("group", { name: "Choose a device" });
  const air = devices.getByRole("button", { name: "iPhone Air", exact: true });
  const duo = devices.getByRole("button", { name: "iPhone Duo", exact: true });
  const airFeatures = page.getByRole("group", {
    name: "Choose an Awy feature",
  });
  await airFeatures
    .getByRole("button", { name: "Strings", exact: true })
    .click();
  await duo.press("Enter");
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /iphone-duo-official-2026-12-21\/home-inside-1280.webp$/,
  );
  const story = page.getByRole("region", {
    name: "Awy on iPhone Duo",
    exact: true,
  });
  await expect(airFeatures).toBeHidden();
  await expect(story).toBeVisible();
  const features = story.getByRole("group", {
    name: "Choose an iPhone Duo feature",
  });
  await expect(features.getByRole("button")).toHaveText([
    "Home",
    "Spaces",
    "Strings",
  ]);
  const views = story.getByRole("group", {
    name: "Choose an iPhone Duo Home view",
  });
  await views
    .getByRole("button", { name: "Profile Studio", exact: true })
    .click();
  await expect(
    story.getByRole("heading", { name: "Your Style. Side by Side." }),
  ).toBeVisible();
  await expect(
    story.getByRole("group", { name: "Choose an iPhone Duo screen" }),
  ).toHaveCount(0);
  await expect(story.locator("img")).toHaveAttribute(
    "src",
    /studio-inside-1280.webp$/,
  );
  await air.click();
  await expect(
    airFeatures.getByRole("button", { name: "Strings", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(story).toBeHidden();
  await duo.click();
  await expect(
    views.getByRole("button", { name: "Profile Studio", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await devices
    .getByRole("button", { name: "iPad Pro", exact: true })
    .press("Enter");
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /ipad-pro-2026-12-21\/home-1200\.webp$/,
  );
  const ipad = page.getByRole("region", { name: "Awy on iPad Pro" });
  await expect(
    ipad.getByRole("heading", { name: "Your Space on iPad Pro" }),
  ).toBeVisible();
  await expect(ipad.getByRole("img")).toHaveAttribute("height", "920");
  await expect(ipad.getByRole("img")).toHaveAttribute("alt", /Settings/);
  const ipadSpaces = ipad.getByRole("button", { name: "Spaces", exact: true });
  await ipadSpaces.press("Enter");
  await expect(
    ipad.getByRole("heading", { name: "Spaces on iPad Pro" }),
  ).toBeVisible();
  await expect(ipad.getByRole("link")).toHaveAttribute(
    "href",
    /ipad-pro-2026-12-21\/spaces-1200\.webp$/,
  );
  await expect(story).toBeHidden();
  await expect(airFeatures).toBeHidden();
  await duo.press("Enter");
  await expect(
    views.getByRole("button", { name: "Profile Studio", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await air.press("Enter");
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /home-840.webp$/,
  );
  await devices
    .getByRole("button", { name: "iPad Pro", exact: true })
    .press("Enter");
  await expect(ipadSpaces).toHaveAttribute("aria-pressed", "true");
  await ipad
    .getByRole("button", { name: "Profile Studio", exact: true })
    .press("Enter");
  await expect(ipad.getByRole("img")).toHaveAttribute(
    "src",
    /ipad-pro-2026-12-21\/studio-1200\.webp$/,
  );

  await ipad
    .getByRole("button", { name: "Strings", exact: true })
    .press("Enter");
  await expect(
    ipad.getByRole("heading", { name: "Strings on iPad Pro" }),
  ).toBeVisible();
  const ipadStrings = ipad.getByRole("img");
  await ipadStrings.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      ipadStrings.evaluate((image) => image.complete && image.naturalWidth > 0),
    )
    .toBe(true);
  await expect(ipad.getByRole("link")).toHaveAttribute(
    "href",
    /ipad-pro-2026-12-21\/strings-1200\.webp$/,
  );

  const watch = devices.getByRole("button", {
    name: "Apple Watch",
    exact: true,
  });
  await watch.press("Enter");
  await expect(watch).toHaveAttribute("aria-pressed", "true");
  await expect(ipad).toBeHidden();
  const watchGallery = page.getByRole("region", { name: "Awy on Apple Watch" });
  await expect(watchGallery).toBeVisible();
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /apple-watch-2026-12-21\/home\.webp$/,
  );
  for (const [label, asset] of [
    ["Home", "home"],
    ["Presence", "presence"],
    ["Notifications", "notifications"],
    ["Pings", "pings"],
  ]) {
    const button = watchGallery.getByRole("button", {
      name: label,
      exact: true,
    });
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const image = watchGallery.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((node) => node.complete && node.naturalWidth))
      .toBe(422);
    await expect(image).toHaveAttribute(
      "src",
      new RegExp(`apple-watch-2026-12-21/${asset}\\.webp$`),
    );
  }
});

test("loads authentic Duo captures in the official open and closed product frames", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.getByRole("button", { name: "iPhone Duo", exact: true }).click();
  const story = page.getByRole("region", {
    name: "Awy on iPhone Duo",
    exact: true,
  });
  const features = story.getByRole("group", {
    name: "Choose an iPhone Duo feature",
  });
  for (const feature of ["Home", "Spaces", "Strings"]) {
    await features.getByRole("button", { name: feature, exact: true }).click();
    const screens = story.getByRole("group", {
      name: "Choose an iPhone Duo screen",
    });
    for (const [screen, width, height] of [
      ["Cover Screen", 879, 1226],
      ["Inside Screen", 1280, 930],
    ]) {
      await screens
        .getByRole("button", { name: screen, exact: true })
        .press("Enter");
      const image = story.locator("img");
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((node) => node.complete && node.naturalWidth > 0),
        )
        .toBe(true);
      await expect(image).toHaveAttribute("width", String(width));
      await expect(image).toHaveAttribute("height", String(height));
      await expect(image).toHaveAttribute(
        "src",
        /\/iphone-duo-official-2026-12-(15|18|21)\//,
      );
      const box = await image.boundingBox();
      expect(box.width / box.height).toBeCloseTo(width / height, 2);
      await expect(story.locator("figcaption")).toContainText(screen);
    }
  }
  await features.getByRole("button", { name: "Spaces", exact: true }).click();
  await story
    .getByRole("group", { name: "Choose an iPhone Duo Spaces view" })
    .getByRole("button", { name: "Lounges", exact: true })
    .click();
  await expect(story.locator("img")).toHaveAttribute(
    "src",
    /lounges-cover-879\.webp$/,
  );
  await expect(
    story.getByRole("group", { name: "Choose an iPhone Duo screen" }),
  ).toHaveCount(0);
  const spacesViews = story.getByRole("group", {
    name: "Choose an iPhone Duo Spaces view",
  });
  await spacesViews
    .getByRole("button", { name: "Challenges", exact: true })
    .press("Enter");
  const comparison = story.getByRole("group", {
    name: "Challenges screen comparison",
  });
  await expect(comparison.getByRole("img")).toHaveCount(2);
  for (const [screen, asset] of [
    ["cover", "challenges-cover-879"],
    ["inside", "challenges-inside-1280"],
  ]) {
    const image = comparison.locator(`img[src$="/${asset}.webp"]`);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((node) => node.complete && node.naturalWidth > 0),
      )
      .toBe(true);
    await expect(
      comparison.getByRole("link", {
        name: new RegExp(`View the ${screen} screen`),
      }),
    ).toHaveAttribute(
      "href",
      new RegExp(`iphone-duo-official-2026-12-21/${asset}\\.webp$`),
    );
  }
  await expect(
    story.getByRole("group", { name: "Choose an iPhone Duo screen" }),
  ).toHaveCount(0);

  await spacesViews
    .getByRole("button", { name: "Events", exact: true })
    .press("Enter");
  const events = story.getByRole("img");
  await events.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      events.evaluate((node) => node.complete && node.naturalWidth > 0),
    )
    .toBe(true);
  await expect(events).toHaveAttribute(
    "src",
    /iphone-duo-official-2026-12-21\/events-cover-879\.webp$/,
  );
  await expect(
    story.getByRole("group", { name: "Choose an iPhone Duo screen" }),
  ).toHaveCount(0);
  await features.getByRole("button", { name: "Home", exact: true }).click();
  await story
    .getByRole("button", { name: "Profile Studio", exact: true })
    .click();
  await expect
    .poll(() =>
      story
        .locator("img")
        .evaluate((node) => node.complete && node.naturalWidth > 0),
    )
    .toBe(true);
  await story
    .getByRole("group", { name: "Choose an iPhone Duo Home view" })
    .getByRole("button", { name: "Colors", exact: true })
    .press("Enter");
  await expect(
    story.getByRole("heading", { name: "Profile Studio Colors" }),
  ).toBeVisible();
  const colors = story.getByRole("img");
  await colors.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      colors.evaluate((image) => image.complete && image.naturalWidth > 0),
    )
    .toBe(true);
  await expect(
    story.getByRole("link", { name: /full resolution/i }),
  ).toHaveAttribute(
    "href",
    /iphone-duo-official-2026-12-21\/studio-colors-inside-1280\.webp$/,
  );
  expect(errors).toEqual([]);
});

test("keeps Duo selectors uniform and screenshots within phone, tablet and desktop layouts", async ({
  page,
}) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.getByRole("button", { name: "iPhone Duo", exact: true }).click();
    const story = page.getByRole("region", {
      name: "Awy on iPhone Duo",
      exact: true,
    });
    for (const button of await story.getByRole("button").all()) {
      const box = await button.boundingBox();
      expect(box.width).toBeCloseTo(120, 1);
      expect(box.height).toBeCloseTo(44, 1);
      expect(
        await button.evaluate(
          (node) => node.scrollWidth <= node.clientWidth + 1,
        ),
      ).toBe(true);
    }
    await expect(story.locator(".framed-capture__stage")).toHaveCSS(
      "border-top-width",
      "0px",
    );
    await expect(story.locator(".framed-capture__stage")).toHaveCSS(
      "padding",
      "0px",
    );
    await story
      .getByRole("button", { name: "Your Space", exact: true })
      .click();
    for (const label of ["Cover Screen", "Inside Screen"]) {
      await story.getByRole("button", { name: label, exact: true }).click();
      const image = await story.locator("img").boundingBox();
      const caption = await story.locator("figcaption").boundingBox();
      expect(caption.x + caption.width / 2).toBeCloseTo(
        image.x + image.width / 2,
        1,
      );
      expect(image.x).toBeGreaterThanOrEqual(0);
      expect(image.x + image.width).toBeLessThanOrEqual(width);
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
    }
  }
});

test("retains keyboard screen switching with reduced motion and recovers after an image failure", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route(
    "**/iphone-duo-official-2026-12-21/home-inside-*.webp",
    (route) => route.abort(),
  );
  await page.goto("/");
  await page
    .getByRole("button", { name: "iPhone Duo", exact: true })
    .press("Enter");
  const story = page.getByRole("region", {
    name: "Awy on iPhone Duo",
    exact: true,
  });
  await story.getByRole("button", { name: "Your Space", exact: true }).click();
  await story.locator("#duo-screen").scrollIntoViewIfNeeded();
  await expect(story.getByText(/This preview couldn’t load/)).toBeVisible();
  await story
    .getByRole("button", { name: "Cover Screen", exact: true })
    .press("Enter");
  const image = story.locator("img");
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      image.evaluate((node) => node.complete && node.naturalWidth > 0),
    )
    .toBe(true);
  await expect(story.getByText(/This preview couldn’t load/)).toHaveCount(0);
  await expect(story.locator(".duo-selection-status")).toHaveText(
    "Home · Cover Screen",
  );
});
