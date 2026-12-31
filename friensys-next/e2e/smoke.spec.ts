import { test, expect } from "@playwright/test";

const pages = [
  { path: "/", h1: /build what.s next/i },
  { path: "/school-erp", h1: /school ERP|management/i },
  { path: "/products", h1: /products|management needs/i },
  { path: "/ai", h1: /AI|school administrators/i },
  { path: "/pricing", h1: /software, workflow and AI/i },
  { path: "/case-studies", h1: /runs in production/i },
  { path: "/case-studies/whatsapp-order-automation", h1: /Tally orders/i },
  { path: "/about", h1: /build software for businesses/i },
  { path: "/contact", h1: /talk to friensys/i },
  { path: "/security", h1: /security|data/i },
  { path: "/services", h1: /workflow automation/i },
  { path: "/how-we-build", h1: /build, release and protect/i },
  { path: "/services/workflow-automation", h1: /workflow automation/i },
  { path: "/blog", h1: /blog|insights/i },
  { path: "/careers", h1: /build AI agents/i },
  { path: "/legal/privacy-policy", h1: /privacy/i },
  { path: "/legal/terms-of-service", h1: /terms/i },
  { path: "/products/messaging", h1: /every message, from sent to read/i },
  { path: "/solutions", h1: /CRM, AI and workflow/i },
  { path: "/solutions/whatsapp-order-automation", h1: /WhatsApp Order Desk/i },
  { path: "/solutions/lending-crm-operations", h1: /Lending CRM/i },
  { path: "/solutions/instagram-whatsapp-replies", h1: /Social Comment Desk/i },
  { path: "/legal/cancellation-policy", h1: /cancellation/i },
  { path: "/legal/refund-policy", h1: /refund/i },
  { path: "/legal/dpdpa-compliance", h1: /dpdpa|compliance/i },
  { path: "/legal/cookie-policy", h1: /cookie/i },
  { path: "/legal/acceptable-use", h1: /acceptable use/i },
];

for (const { path, h1 } of pages) {
  test(`${path} → 200 + H1 + no console errors`, async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);

    const h1El = page.locator("h1").first();
    await expect(h1El).toBeVisible();
    const h1Text = await h1El.textContent();
    expect(h1Text).toMatch(h1);

    expect(consoleErrors).toHaveLength(0);
  });
}

test("product slug page renders", async ({ page }) => {
  const response = await page.goto("/products/fees-management");
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1").first()).toBeVisible();
});

test("blog slug page renders", async ({ page }) => {
  const response = await page.goto("/blog/school-erp-implementation-guide");
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1").first()).toBeVisible();
});

test("404 page shows not found message", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist-xyz");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1").first()).toContainText(/not found/i);
});

test("sitemap.xml is accessible", async ({ page }) => {
  const response = await page.goto("/sitemap.xml");
  expect(response?.status()).toBe(200);
  const content = await page.content();
  expect(content).toContain("<urlset");
});

test("robots.txt is accessible", async ({ page }) => {
  const response = await page.goto("/robots.txt");
  expect(response?.status()).toBe(200);
});

test("llms.txt is accessible", async ({ page }) => {
  const response = await page.goto("/llms.txt");
  expect(response?.status()).toBe(200);
});

test("header menu stays open after a click and while moving to a link", async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 800 });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Our Platforms" });
  const link = page.locator('header a[href="/products/escalation"]');
  await button.click();
  await page.waitForTimeout(400);
  await expect(link).toBeVisible();

  // Leaving the panel briefly must not close it.
  await page.mouse.move(5, 400);
  await page.waitForTimeout(100);
  await link.hover();
  await page.waitForTimeout(500);
  await link.click();
  await expect(page).toHaveURL(/\/products\/escalation$/);
  await expect(link).toBeHidden();
});
