import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const SCREENSHOT_DIR = path.join(process.cwd(), 'qa-report', 'screenshots');

const VIEWPORTS = [
  { name: 'mobile-360x640', width: 360, height: 640 },
  { name: 'mobile-390x844', width: 390, height: 844 },
  { name: 'mobile-landscape-844x390', width: 844, height: 390 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'tablet-820x1180', width: 820, height: 1180 },
  { name: 'laptop-1280x800', width: 1280, height: 800 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
];

test.describe('Portfolio Responsiveness & Layout Audit', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow, broken images, or console errors at ${vp.name}`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedRequests: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('response', (res) => {
        if (res.status() >= 400 && !res.url().includes('/api/contact')) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(400);

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${vp.name}.png`),
        fullPage: false,
      });

      // Verify eager & lazy images load without broken URLs
      await page.locator('#projects').scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('img'))
          .filter((img) => img.offsetParent !== null && img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute('src'));
      });
      expect(brokenImages).toEqual([]);

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
      expect(failedRequests).toEqual([]);
    });
  }
});

test.describe('Functional, Accessibility, SEO & Security Flows', () => {
  test('mobile hamburger menu opens and closes cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const menuBtn = page.getByRole('button', { name: 'Toggle navigation menu' });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole('button', { name: 'Ask AI Assistant' })).toBeVisible();
    await menuBtn.click();
    await expect(page.getByRole('button', { name: 'Ask AI Assistant' })).toBeHidden();
  });

  test('desktop interactive flows: About, Skills, Projects, Resume, Contact, AI & Theme', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // SEO metadata check
    await expect(page).toHaveTitle(/Soham Ghatol/);
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDesc).toBeTruthy();

    // About section interactive CLI
    await page.getByRole('button', { name: 'Open Interactive CLI' }).click();
    const termInput = page.getByPlaceholder(/help \| skills \| projects/i);
    await termInput.fill('whoami');
    await termInput.press('Enter');
    await expect(page.getByText(/Soham Nilesh Ghatol/i).first()).toBeVisible();

    // Skills Index view & Details Drawer
    await page.locator('#skills').getByRole('button', { name: 'Index' }).click();
    await page.locator('#skills').getByRole('button', { name: 'FastAPI' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();

    // Projects modal open & ESC close
    await page.locator('#projects').getByRole('button', { name: 'Medi_Flow', exact: true }).click();
    await expect(page.getByText(/First-Expiry-First-Out/i).first()).toBeVisible();
    await page.keyboard.press('Escape');

    // Resume ATS view & PDF download check
    await page.getByRole('button', { name: 'ATS Printable Document' }).click();
    await expect(page.getByText('Professional Experience').first()).toBeVisible();
    const pdfRes = await page.request.get('/Soham_Ghatol_resume%20(1).pdf');
    expect(pdfRes.status()).toBe(200);

    // Contact form validation & submission
    await page.fill('input[name="name"]', 'Recruiter Test');
    await page.fill('input[name="email"]', 'recruiter@example.com');
    await page.fill('input[name="subject"]', 'Interview');
    await page.fill('textarea[name="message"]', '<script>alert(1)</script>Interested in your FastAPI & AI work.');
    await page.getByRole('button', { name: /Send/i }).click();
    await expect(page.getByRole('heading', { name: 'Message Sent' })).toBeVisible();

    // AI Assistant robot open & close
    await page.getByRole('button', { name: 'Open AI Portfolio Assistant' }).click();
    await expect(page.getByText('Soham AI', { exact: true })).toBeVisible();
    await page.keyboard.press('Escape');

    // Theme toggle
    const themeBtn = page.getByRole('button', { name: /Toggle theme/i });
    if (await themeBtn.count()) {
      await themeBtn.first().click();
    }
  });

  test('404 page and security endpoints return expected statuses', async ({ request }) => {
    const notFound = await request.get('/non-existent-route-qa-check');
    expect(notFound.status()).toBe(404);

    const secTxt = await request.get('/.well-known/security.txt');
    expect(secTxt.status()).toBe(200);

    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);

    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
  });
});
