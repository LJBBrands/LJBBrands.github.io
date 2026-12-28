import { expect, test } from "@playwright/test";
import { FORMSPREE_ENDPOINT } from "../../src/data/interest.js";
import { PUBLIC_EMAIL } from "../../src/data/contact.js";

test("website policies cover confirmed operator and waitlist facts while app policies stay separate", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Footer" })
    .getByRole("link", { name: "Privacy Policy" })
    .click();
  await expect(page).toHaveURL(/\/website-privacy\/$/);
  await expect(page.locator("h1")).toHaveText("Privacy Policy");
  await expect(page.locator("main")).toContainText("Florida, United States");
  await expect(page.locator("main")).toContainText(
    "retained until spring 2027",
  );
  await expect(page.locator("main")).not.toContainText(
    "Draft for Owner Review",
  );
  await page
    .getByRole("link", { name: "Awy App Privacy Policy" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/privacy\/$/);
  await expect(page.getByText("Last updated: August 26, 2026")).toBeVisible();
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Footer" })
    .getByRole("link", { name: "Terms & Conditions" })
    .click();
  await expect(page).toHaveURL(/\/website-terms\/$/);
  await expect(page.locator("h1")).toHaveText("Terms & Conditions");
  await expect(page.locator("main")).toContainText("Florida, United States");
  await expect(page.locator("main")).not.toContainText(
    "Draft for Owner Review",
  );
  await expect(
    page.getByRole("link", { name: "Awy App Terms of Service" }).first(),
  ).toHaveAttribute("href", "/terms/");
});

test("a normal visit sends no third-party requests and sets no tracking storage", async ({
  page,
  context,
}) => {
  const thirdParties = [];
  page.on("request", (request) => {
    if (new URL(request.url()).origin !== "http://127.0.0.1:4173")
      thirdParties.push(request.url());
  });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("#hero-screen img").first()).toHaveAttribute(
    "fetchpriority",
    "high",
  );
  await expect(page.locator('link[rel="preload"][as="image"]')).toHaveCount(1);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  expect(await page.evaluate(() => Object.keys(sessionStorage))).toEqual([]);
  expect(thirdParties).toEqual([]);
});

test("browser form validation, plain-text submission and rate-limit recovery work without live submissions", async ({
  page,
}) => {
  let received = 0;
  let submission = "";
  await page.route(FORMSPREE_ENDPOINT, async (route) => {
    received += 1;
    submission = route.request().postData() ?? "";
    await route.fulfill({
      status: received === 1 ? 429 : 200,
      contentType: "application/json",
      body: received === 1 ? '{"error":"rate limited"}' : '{"ok":true}',
    });
  });
  await page.goto("/#get-involved");
  const form = page.getByRole("form", { name: "Waitlist inquiry" });
  await form.locator('[name="name"]').fill("   ");
  await form.locator('[name="email"]').fill(PUBLIC_EMAIL);
  await form.getByRole("button", { name: "Register Interest" }).click();
  expect(received).toBe(0);
  await form.locator('[name="name"]').fill("  A Reader  ");
  await form
    .locator('[name="message"]')
    .fill('<script>alert("untrusted text")</script>');
  await form.getByRole("button", { name: "Register Interest" }).click();
  await expect(form.getByRole("alert")).toContainText("Too many requests");
  await expect(form.locator('[name="email"]')).toHaveValue(PUBLIC_EMAIL);
  await form.getByRole("button", { name: "Register Interest" }).click();
  await expect(form.getByRole("status")).toContainText("received");
  expect(received).toBe(2);
  expect(submission).toContain("A Reader");
  expect(submission).not.toContain("  A Reader  ");
  expect(submission).toContain('<script>alert("untrusted text")</script>');
  await expect(form.locator('[name="email"]')).toHaveValue("");
});
