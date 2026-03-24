const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const URLS = [
  // Pages
  { url: 'https://fortified-tech.com/', name: 'home' },
  { url: 'https://fortified-tech.com/contact-us/', name: 'contact' },
  { url: 'https://fortified-tech.com/thank-you/', name: 'thank-you' },
  { url: 'https://fortified-tech.com/customers/', name: 'customers' },
  { url: 'https://fortified-tech.com/blog/', name: 'blog' },
  { url: 'https://fortified-tech.com/gallery/', name: 'gallery' },
  { url: 'https://fortified-tech.com/resources/faq-glossary/', name: 'faq-glossary' },
  { url: 'https://fortified-tech.com/resources/about-us/', name: 'about-us' },
  { url: 'https://fortified-tech.com/our-partners/', name: 'our-partners' },
  { url: 'https://fortified-tech.com/use-cases/', name: 'use-cases' },
  { url: 'https://fortified-tech.com/industries/', name: 'industries' },
  { url: 'https://fortified-tech.com/resources/', name: 'resources' },
  // Service Pages
  { url: 'https://fortified-tech.com/services/proactive-security/', name: 'services--proactive-security' },
  { url: 'https://fortified-tech.com/services/access-control/', name: 'services--access-control' },
  { url: 'https://fortified-tech.com/services/intercom-systems/', name: 'services--intercom-systems' },
  { url: 'https://fortified-tech.com/services/live-video-alarm/', name: 'services--live-video-alarm' },
  { url: 'https://fortified-tech.com/services/connectivity-solutions/', name: 'services--connectivity-solutions' },
  { url: 'https://fortified-tech.com/services/cabling-services/', name: 'services--cabling-services' },
  { url: 'https://fortified-tech.com/services/security-assessment-cpted/', name: 'services--security-assessment-cpted' },
  { url: 'https://fortified-tech.com/services/air-quality-monitoring/', name: 'services--air-quality-monitoring' },
  { url: 'https://fortified-tech.com/services/guest-management-workplace-solutions/', name: 'services--guest-management-workplace-solutions' },
  // Blog Posts
  { url: 'https://fortified-tech.com/the-future-of-cloud-based-security-systems/', name: 'post--future-cloud-security' },
  { url: 'https://fortified-tech.com/network-integration-strategies-for-distributed-organizations/', name: 'post--network-integration-strategies' },
  { url: 'https://fortified-tech.com/smart-technology-solutions-for-modern-businesses/', name: 'post--smart-technology-solutions' },
  // Category Pages
  { url: 'https://fortified-tech.com/category/security/', name: 'category--security' },
  { url: 'https://fortified-tech.com/category/connectivity/', name: 'category--connectivity' },
  { url: 'https://fortified-tech.com/category/infrastructure/', name: 'category--infrastructure' },
];

const SCREENSHOTS_DIR = path.join(__dirname, 'screenshots');

async function run() {
  console.log(`Taking screenshots of ${URLS.length} pages...\n`);

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });

  const results = [];

  for (const { url, name } of URLS) {
    const page = await context.newPage();
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      // Dismiss any popups / cookie banners if present
      await page.waitForTimeout(1500);

      const filepath = path.join(SCREENSHOTS_DIR, `${name}.png`);
      await page.screenshot({ path: filepath, fullPage: true });
      console.log(`✓ ${name}`);
      results.push({ name, url, status: 'ok', file: `${name}.png` });
    } catch (err) {
      console.error(`✗ ${name} — ${err.message}`);
      results.push({ name, url, status: 'error', error: err.message });
    } finally {
      await page.close();
    }
  }

  await browser.close();

  // Write results log
  const log = results.map(r =>
    r.status === 'ok'
      ? `✓ ${r.name} → ${r.file}`
      : `✗ ${r.name} — ERROR: ${r.error}`
  ).join('\n');

  fs.writeFileSync(path.join(SCREENSHOTS_DIR, 'screenshot-log.txt'), log);

  const ok = results.filter(r => r.status === 'ok').length;
  const fail = results.filter(r => r.status === 'error').length;
  console.log(`\nDone. ${ok} succeeded, ${fail} failed.`);
  console.log(`Log saved to screenshots/screenshot-log.txt`);
}

run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
