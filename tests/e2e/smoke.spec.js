import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "phone", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1280, height: 800 },
];

async function collectedCss(page) {
  return page.evaluate(() =>
    [...document.styleSheets]
      .flatMap((sheet) => {
        try {
          return [...sheet.cssRules].map((rule) => rule.cssText);
        } catch {
          return [];
        }
      })
      .join("\n"),
  );
}

test.describe("homepage smoke", () => {
  for (const viewport of VIEWPORTS) {
    test(`has no horizontal overflow at ${viewport.name} ${viewport.width}x${viewport.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto("/");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
    });
  }

  test("keeps the top device chooser clear of fixed navigation with a safe area", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    for (const safeTop of [0, 59]) {
      await page.addStyleTag({
        content: `:root { --safe-top: ${safeTop}px; }`,
      });
      const headerBottom = await page
        .locator(".site-header")
        .evaluate((node) => node.getBoundingClientRect().bottom);
      const chooserTop = await page
        .getByRole("group", { name: "Choose a device" })
        .evaluate((node) => node.getBoundingClientRect().top);
      expect(
        chooserTop,
        `chooser should clear navigation at a ${safeTop}px top safe area`,
      ).toBeGreaterThanOrEqual(headerBottom + 16);
    }
  });

  test("includes safe-area CSS for the header, menu, and dialog", async ({
    page,
  }) => {
    await page.goto("/");
    const css = await collectedCss(page);

    expect(css).toContain("safe-area-inset-top");
    expect(css).toContain("safe-area-inset-right");
    expect(css).toContain("safe-area-inset-bottom");
    expect(css).toContain("safe-area-inset-left");

    const headerPadding = await page
      .locator(".site-header")
      .evaluate((node) => getComputedStyle(node).paddingTop);
    expect(headerPadding).toMatch(/^\d+(\.\d+)?px$/);
  });

  test("uses instant section scrolling when reduced motion is requested", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await page.evaluate(() => {
      window.__scrollBehaviors = [];
      const original = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function scrollIntoViewSpy(options) {
        window.__scrollBehaviors.push(options);
        return original.call(this, options);
      };
    });

    await page
      .locator(".visual-hero")
      .getByRole("link", { name: "Explore Awy" })
      .click();

    const behaviors = await page.evaluate(() => window.__scrollBehaviors);
    expect(
      behaviors.some((options) => options && options.behavior === "auto"),
    ).toBe(true);
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("opens, moves focus, restores the trigger, and keeps 44px targets", async ({
    page,
  }) => {
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: "Open menu" });
    await expect(menuButton).toBeVisible();

    const menuBox = await menuButton.boundingBox();
    expect(menuBox?.width).toBeGreaterThanOrEqual(44);
    expect(menuBox?.height).toBeGreaterThanOrEqual(44);

    await menuButton.click();
    await expect(
      page.getByRole("navigation", { name: "Mobile" }),
    ).toBeVisible();
    await expect(page.locator("#mobile-nav a").first()).toBeFocused();

    const firstLinkBox = await page
      .locator("#mobile-nav a")
      .first()
      .boundingBox();
    expect(firstLinkBox?.height).toBeGreaterThanOrEqual(44);

    await page.keyboard.press("Escape");
    await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(
      0,
    );
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("restores page scroll after the menu closes", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("heading", { name: "Here’s What Connection Looks Like." })
      .scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => window.scrollY);
    expect(before).toBeGreaterThan(50);

    await page
      .getByRole("button", { name: "Open menu" })
      .click({ force: true });
    await expect(
      page.getByRole("navigation", { name: "Mobile" }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Close menu" })
      .click({ force: true });

    await page.waitForFunction(
      (expected) => Math.abs(window.scrollY - expected) < 2,
      before,
    );
  });
});

test.describe("product presentation", () => {
  test("preserves a genuine feature swipe ending over a screenshot selector", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 1400 });
    await page.goto("/");
    const story = page.getByRole("region", {
      name: "What you can do with Awy",
    });
    const features = story.getByRole("group", {
      name: "Choose an Awy feature",
    });
    await features.getByRole("button", { name: "Spaces", exact: true }).click();
    const visual = page.locator("#feature-community .story-chapter__visual");
    const lounges = story
      .getByRole("group", { name: "Choose a Spaces view" })
      .getByRole("button", { name: "Lounges", exact: true });
    await visual.scrollIntoViewIfNeeded();
    const panel = await visual.boundingBox();
    const choice = await lounges.boundingBox();
    const y = choice.y + choice.height / 2;
    await page.mouse.move(panel.x + panel.width - 8, y);
    await page.mouse.down();
    await page.mouse.move(choice.x + choice.width / 2, y);
    await page.mouse.up();
    await expect(
      features.getByRole("button", { name: "Strings", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("keeps view selection local after a swipe is released outside the image panel", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 1400 });
    await page.goto("/");
    const story = page.getByRole("region", {
      name: "What you can do with Awy",
    });
    const spaces = story
      .getByRole("group", { name: "Choose an Awy feature" })
      .getByRole("button", { name: "Spaces", exact: true });
    await spaces.click();
    const visual = page.locator("#feature-community .story-chapter__visual");
    const lounges = story
      .getByRole("group", { name: "Choose a Spaces view" })
      .getByRole("button", { name: "Lounges", exact: true });
    await visual.scrollIntoViewIfNeeded();
    const panel = await visual.boundingBox();
    const choice = await lounges.boundingBox();
    const y = choice.y + choice.height / 2;
    await page.mouse.move(panel.x + panel.width - 8, y);
    await page.mouse.down();
    await page.mouse.move(panel.x + panel.width + 20, y);
    await page.mouse.up();
    await lounges.click();
    await expect(spaces).toHaveAttribute("aria-pressed", "true");
    await expect(lounges).toHaveAttribute("aria-pressed", "true");
    await expect(story.locator("article:not([hidden]) img")).toHaveAttribute(
      "src",
      /lounges-840\.webp$/,
    );
  });

  test("keeps screen selectors equal in size across layouts and selections", async ({
    page,
  }) => {
    for (const viewport of [
      { width: 375, height: 812 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1280, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto("/");
      const features = page.getByRole("group", {
        name: "Choose an Awy feature",
      });
      let expectedSize;
      const checkChoices = async (selector) => {
        const buttons = page.locator(selector);
        for (const button of await buttons.all()) {
          const bounds = await button.boundingBox();
          expect(bounds.width).toBeGreaterThanOrEqual(44);
          expect(bounds.height).toBeGreaterThanOrEqual(44);
          expectedSize ??= bounds;
          expect(bounds.width).toBeCloseTo(expectedSize.width, 1);
          expect(bounds.height).toBeCloseTo(expectedSize.height, 1);
          expect(
            await button.evaluate(
              (node) => node.scrollWidth <= node.clientWidth + 1,
            ),
          ).toBe(true);
        }
      };
      await checkChoices(".visual-hero__choices button");
      await checkChoices(".feature-picker button");
      await checkChoices("#feature-home .story-view-picker button");
      await features
        .getByRole("button", { name: "Spaces", exact: true })
        .click();
      await checkChoices("#feature-community .story-view-picker button");
      await page
        .getByRole("group", { name: "Choose a Spaces view" })
        .getByRole("button", { name: "Challenges", exact: true })
        .click();
      await checkChoices("#feature-community .story-view-picker button");
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });

  test("browses authentic app screens with accessible carousel controls", async ({
    page,
  }) => {
    await page.goto("/");
    const story = page.getByRole("region", {
      name: "What you can do with Awy",
    });
    const picker = story.getByRole("group", { name: "Choose an Awy feature" });
    await expect(story).toHaveAttribute("aria-roledescription", "carousel");
    await expect(
      story.getByRole("button", { name: "Previous Awy feature" }),
    ).toBeDisabled();
    const screens = [
      { label: "Home", path: "home", kicker: "01 / HOME" },
      { label: "Spaces", path: "spaces", kicker: "02 / SPACES" },
      { label: "Strings", path: "strings", kicker: "03 / STRINGS" },
      { label: "Canvas", path: "canvas", kicker: "04 / CANVAS" },
      { label: "Ripple", path: "ripple", kicker: "05 / RIPPLE" },
    ];
    for (const screen of screens) {
      const choice = picker.getByRole("button", {
        name: screen.label,
        exact: true,
      });
      await choice.press("Enter");
      await expect(choice).toHaveAttribute("aria-pressed", "true");
      await expect(
        story.getByText(screen.kicker, { exact: true }),
      ).toBeVisible();
      const image = story.locator("article:not([hidden]) img");
      await expect(image).toHaveCount(1);
      await expect(image).toHaveAttribute(
        "src",
        new RegExp(`${screen.path}-840\\.webp$`),
      );
      await expect(image).toBeVisible();
      await expect
        .poll(() =>
          image.evaluate((node) => node.complete && node.naturalWidth > 0),
        )
        .toBe(true);
    }
    await expect(
      story.getByRole("button", { name: "Next Awy feature" }),
    ).toBeDisabled();
    await story.getByRole("button", { name: "Previous Awy feature" }).click();
    await expect(
      picker.getByRole("button", { name: "Canvas", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#hero-screen img")).toHaveAttribute(
      "src",
      /home-840\.webp$/,
    );
    await expect(story.locator(".device-capture")).toHaveCount(0);
    await expect(story.locator(".device-frame")).toHaveCount(5);
    await expect(
      page.getByRole("button", { name: "View Awy project" }),
    ).toHaveCount(0);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("switches feature detail views without changing the hero", async ({
    page,
  }) => {
    await page.goto("/");
    const story = page.getByRole("region", {
      name: "What you can do with Awy",
    });
    const features = story.getByRole("group", {
      name: "Choose an Awy feature",
    });
    const spaces = features.getByRole("button", {
      name: "Spaces",
      exact: true,
    });
    await spaces.click();
    const views = story.getByRole("group", { name: "Choose a Spaces view" });
    const lounges = views.getByRole("button", { name: "Lounges", exact: true });
    await lounges.press("Enter");
    await expect(lounges).toHaveAttribute("aria-pressed", "true");
    await expect(spaces).toHaveAttribute("aria-pressed", "true");
    await expect(
      story.getByRole("heading", {
        name: "Find a Community. Make Yourself at Home.",
      }),
    ).toBeVisible();
    const image = story.locator("article:not([hidden]) img");
    await expect(image).toHaveAttribute("src", /lounges-840\.webp$/);
    await expect
      .poll(() =>
        image.evaluate((node) => node.complete && node.naturalWidth > 0),
      )
      .toBe(true);
    for (const button of await views.getByRole("button").all()) {
      const box = await button.boundingBox();
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    await features
      .getByRole("button", { name: "Strings", exact: true })
      .click();
    await spaces.click();
    await expect(image).toHaveAttribute("src", /lounges-840\.webp$/);
    await views.getByRole("button", { name: "Overview", exact: true }).click();
    await expect(image).toHaveAttribute("src", /spaces-840\.webp$/);
    await features.getByRole("button", { name: "Home", exact: true }).click();
    const homeViews = story.getByRole("group", { name: "Choose a Home view" });
    await homeViews
      .getByRole("button", { name: "Profile Studio", exact: true })
      .press("Enter");
    await expect(image).toHaveAttribute("src", /studio-840\.webp$/);
    await expect(
      story.getByRole("heading", { name: "Your Space. Your Style." }),
    ).toBeVisible();
    await homeViews
      .getByRole("button", { name: "Backdrop", exact: true })
      .click();
    await expect(image).toHaveAttribute("src", /backdrop-840\.webp$/);
    await expect(
      story.getByRole("heading", { name: "Set the Mood for Your Space." }),
    ).toBeVisible();
    await homeViews
      .getByRole("button", { name: "Your Space", exact: true })
      .click();
    await expect(image).toHaveAttribute("src", /home-840\.webp$/);
    await expect(page.locator("#hero-screen img")).toHaveAttribute(
      "src",
      /home-840\.webp$/,
    );
  });

  test("shows the Awy brand and development status", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".visual-hero .brand-line")).toHaveText(
      "Always Welcoming You",
    );
    await expect(
      page.locator("footer").getByText("Always Welcoming You", { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Awy (Away) from the Bullsh!t" }),
    ).toBeVisible();
    await expect(page.locator(".development-badge")).toHaveText(
      "In development",
    );
    await expect(page.locator(".availability-note")).toHaveText(
      "External beta isn’t available yet.",
    );
    await expect(page.locator(".platform-roadmap")).toHaveText(
      "Planned for iOS, iPadOS and watchOS. Android coming later.",
    );
    await page
      .locator("#questions summary")
      .filter({ hasText: "Which Platforms Are Planned?" })
      .click();
    await expect(
      page
        .locator("#questions details")
        .filter({ hasText: "Which Platforms Are Planned?" }),
    ).toContainText(
      "Planned for iOS, iPadOS and watchOS. Android coming later.",
    );
    await page
      .locator("#questions summary")
      .filter({ hasText: "Can I Try Awy Now?" })
      .click();
    await expect(
      page.getByText(
        /this does not provide immediate access or reserve a beta place/,
      ),
    ).toBeVisible();
    await expect(page.locator('[name="description"]')).toHaveAttribute(
      "content",
      /Always Welcoming You/,
    );
  });
});

test.describe("consumer navigation", () => {
  test("desktop nav reaches Questions and the waitlist", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link", { name: "Explore Awy" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Questions" })).toBeVisible();
    await expect(
      nav.getByRole("link", { name: "Register Interest" }),
    ).toBeVisible();
    await expect(nav.getByRole("link", { name: "Investors" })).toHaveCount(0);

    await nav.getByRole("link", { name: "Questions" }).click();
    await expect(
      page.getByRole("heading", { name: "A Little More About Awy." }),
    ).toBeInViewport();

    await nav.getByRole("link", { name: "Register Interest" }).click();
    await expect(
      page.getByRole("form", { name: "Waitlist inquiry" }),
    ).toBeInViewport();
  });

  test("mobile menu reaches Questions and the waitlist", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("navigation", { name: "Mobile" });
    await expect(menu.getByRole("link", { name: "Explore Awy" })).toBeVisible();
    await expect(menu.getByRole("link", { name: "Questions" })).toBeVisible();
    await expect(
      menu.getByRole("link", { name: "Register Interest" }),
    ).toBeVisible();

    await menu.getByRole("link", { name: "Questions" }).click();
    await expect(menu).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "A Little More About Awy." }),
    ).toBeInViewport();

    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "Register Interest" })
      .click();
    await expect(
      page.getByRole("heading", { name: "Be Part of What’s Next." }),
    ).toBeInViewport();
    await expect(
      page.getByRole("form", { name: "Waitlist inquiry" }),
    ).toBeVisible();
  });
});

const PUBLIC_EMAIL = "dev.ljbmedia@gmail.com";

test.describe("public contact", () => {
  test("shows the approved email in contact, footer, and metadata", async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");
    await expect(
      page
        .getByRole("link", { name: `Contact Awy at ${PUBLIC_EMAIL}` })
        .first(),
    ).toBeVisible();
    await expect(page.locator(".contact-primary-action__email")).toHaveText(
      PUBLIC_EMAIL,
    );
    await expect(
      page.locator(".contact-primary-action__email"),
    ).toHaveAttribute(
      "href",
      new RegExp(`^mailto:${PUBLIC_EMAIL.replaceAll(".", "\\.")}`),
    );
    await expect(
      page.getByRole("navigation", { name: "Department contacts" }),
    ).toHaveCount(0);

    const footer = page.locator("footer");
    await expect(footer.getByText(PUBLIC_EMAIL, { exact: true })).toBeVisible();
    await expect(
      footer.getByRole("link", {
        name: `Contact Awy at ${PUBLIC_EMAIL}`,
      }),
    ).toHaveAttribute(
      "href",
      new RegExp(`^mailto:${PUBLIC_EMAIL.replaceAll(".", "\\.")}`),
    );

    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    expect(jsonLd).toContain(`"email": "${PUBLIC_EMAIL}"`);
    expect(jsonLd).toContain("SoftwareApplication");
    expect(jsonLd).toContain('"name": "Awy"');
    expect(jsonLd).not.toMatch(/@ljbbrands\.com/);
    expect(errors).toEqual([]);
  });

  test("uses the approved email on privacy and terms pages", async ({
    page,
  }) => {
    await page.goto("/privacy/");
    await expect(page.getByText("Last updated: August 26, 2026")).toBeVisible();
    await expect(
      page.getByRole("link", { name: PUBLIC_EMAIL }).first(),
    ).toHaveAttribute("href", `mailto:${PUBLIC_EMAIL}`);

    await page.goto("/terms/");
    await expect(
      page.getByText("Last updated: September 5, 2026"),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: PUBLIC_EMAIL }).first(),
    ).toHaveAttribute("href", `mailto:${PUBLIC_EMAIL}`);
  });
});

test.describe("legal page metadata", () => {
  test("declares self-referential canonical URLs on privacy and terms", async ({
    page,
  }) => {
    await page.goto("/privacy/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://ljbbrands.github.io/privacy/",
    );

    await page.goto("/terms/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://ljbbrands.github.io/terms/",
    );
  });
});

test("hero screen choices work with the keyboard and preserve waitlist navigation", async ({
  page,
}) => {
  await page.goto("/");
  const choices = page.getByRole("group", { name: "Explore Awy screens" });
  const home = choices.getByRole("button", { name: "Your Space", exact: true });
  await expect(home).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /home-840\.webp$/,
  );
  const canvas = choices.getByRole("button", {
    name: "Your Canvas",
    exact: true,
  });
  await canvas.focus();
  await page.keyboard.press("Enter");
  await expect(canvas).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /canvas-840\.webp$/,
  );
  await expect(page.locator("#hero-screen figcaption")).toHaveText(
    "Canvas — Your Expression Space · iPhone Air development preview",
  );
  await expect(page.locator("#hero-screen .device-frame")).toHaveCount(1);
  const strings = choices.getByRole("button", {
    name: "Your Strings",
    exact: true,
  });
  await strings.focus();
  await page.keyboard.press("Enter");
  await expect(strings).toHaveAttribute("aria-pressed", "true");
  await expect(canvas).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /strings-840\.webp$/,
  );
  await expect(page.locator("#hero-screen figcaption")).toHaveText(
    "Strings — Recent Conversations · iPhone Air development preview",
  );
  await home.click();
  await expect(strings).toHaveAttribute("aria-pressed", "false");
  await expect(home).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#hero-screen img")).toHaveAttribute(
    "src",
    /home-840\.webp$/,
  );
  await page
    .locator(".visual-hero")
    .getByRole("link", { name: "Register Interest" })
    .click();
  await expect(
    page.getByRole("form", { name: "Waitlist inquiry" }),
  ).toBeVisible();
});
