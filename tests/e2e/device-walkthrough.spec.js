import { expect, test } from "@playwright/test";

const previews = [
  [".visual-hero img", 2],
  ["#projects img", 5],
];

test("the product story shows seven essential previews without selectors or galleries", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("tablist")).toHaveCount(0);
  await expect(page.getByText("More screens", { exact: true })).toHaveCount(0);
  await expect(page.locator("main img")).toHaveCount(7);
  for (const [selector, count] of previews)
    await expect(page.locator(selector)).toHaveCount(count);
  await expect(page.locator("#projects article")).toHaveCount(5);
  await expect(page.locator("#projects figcaption")).toHaveCount(0);
  await expect(page.locator("#spaces img")).toHaveAttribute(
    "src",
    /iphone-air-official-2026-12-26\/spaces-840.webp$/,
  );
  await expect(page.locator("#strings img")).toHaveAttribute(
    "src",
    /iphone-air-official-2026-12-26\/strings-840.webp$/,
  );
  await expect(page.locator("#studio img")).toHaveAttribute(
    "src",
    /ipad-pro-2026-12-26\/colors-1200.webp$/,
  );
});

test("large previews alternate with their explanations and stack clearly on mobile", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [320, 390, 820, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
    let previousBottom = 0;
    for (const [index, card] of (
      await page.locator("#projects article").all()
    ).entries()) {
      const bounds = await card.evaluate((el) => {
        const card = el.getBoundingClientRect();
        const image = el.querySelector("img").getBoundingClientRect();
        const copy = el
          .querySelector(".product-area__copy")
          .getBoundingClientRect();
        return {
          card: card.toJSON(),
          image: image.toJSON(),
          copy: copy.toJSON(),
          top: card.top + scrollY,
          bottom: card.bottom + scrollY,
          wide: el.classList.contains("product-area--wide"),
        };
      });
      expect(bounds.image.left).toBeGreaterThanOrEqual(bounds.card.left);
      expect(bounds.image.right).toBeLessThanOrEqual(bounds.card.right);
      expect(bounds.image.bottom).toBeLessThanOrEqual(bounds.card.bottom);
      expect(bounds.top).toBeGreaterThanOrEqual(previousBottom - 1);
      previousBottom = bounds.bottom;
      if (bounds.wide) {
        expect(bounds.image.width).toBeGreaterThan(bounds.card.width * 0.8);
        expect(bounds.image.top).toBeGreaterThanOrEqual(bounds.copy.bottom);
      } else {
        expect(bounds.image.width).toBeGreaterThanOrEqual(
          Math.min(280, width - 32),
        );
        if (width <= 700) {
          expect(bounds.image.top).toBeGreaterThan(bounds.copy.bottom);
        } else if (index % 2 === 0) {
          expect(bounds.image.right).toBeLessThan(bounds.copy.left);
        } else {
          expect(bounds.copy.right).toBeLessThan(bounds.image.left);
        }
      }
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  expect(errors).toEqual([]);
});

test("screenshot detail links open the authentic image in a separate tab from the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  const links = page.locator("#projects a");
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveAttribute(
      "href",
      await link.locator("img").getAttribute("src"),
    );
  }
  const link = page.getByRole("link", {
    name: "View Spaces preview at full size in a new tab",
  });
  await link.focus();
  const popupPromise = page.waitForEvent("popup");
  await link.press("Enter");
  const popup = await popupPromise;
  await popup.waitForLoadState();
  expect(popup.url()).toMatch(/spaces-840.webp$/);
  await popup.close();
});

test("previously shared device links reach the relevant simplified preview", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [hash, target] of [
    ["iphone-air", ".visual-hero"],
    ["iphone-duo", ".visual-hero"],
    ["ipad-pro", "#studio"],
    ["apple-watch", "#get-involved"],
  ]) {
    await page.goto(`/#${hash}`);
    await expect(page.locator(target)).toBeInViewport();
  }
});
