const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

(async function run() {
  const previewUrl = process.env.PREVIEW_URL || 'http://localhost:4174/preview';
  const downloadDir = path.resolve(__dirname, '../tmp-downloads');
  if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir, { recursive: true });

  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  const client = await page.target().createCDPSession();
  await client.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: downloadDir });

  console.log('Navigating to', previewUrl);
  await page.goto(previewUrl, { waitUntil: 'networkidle2' });

  // Find the Download PDF button by searching button text in the page context and click it.
  const clicked = await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const target = buttons.find((b) => {
      const t = (b.textContent || '').trim();
      return t.includes('Download PDF') || t.includes('📥 Download PDF') || t.includes('📥 Download');
    });
    if (!target) return false;
    target.click();
    return true;
  });

  if (!clicked) {
    console.error('Download button not found on', previewUrl);
    const debugDir = path.resolve(__dirname, '../tmp-debug');
    if (!fs.existsSync(debugDir)) fs.mkdirSync(debugDir, { recursive: true });
    await page.screenshot({ path: path.join(debugDir, 'preview-screenshot.png'), fullPage: true });
    fs.writeFileSync(path.join(debugDir, 'preview-page.html'), await page.content());
    console.error('Saved screenshot and page HTML to', debugDir);
    await browser.close();
    process.exit(4);
  }

  console.log('Clicked Download PDF button (page-side).');

  const timeoutMs = 20000;
  const start = Date.now();
  let pdfFile = null;
  while (Date.now() - start < timeoutMs) {
    const files = fs.readdirSync(downloadDir).filter((f) => f.toLowerCase().endsWith('.pdf'));
    if (files.length) {
      pdfFile = path.join(downloadDir, files[0]);
      break;
    }
    await new Promise((r) => setTimeout(r, 500));
  }

  if (pdfFile) {
    console.log('PDF generated successfully:', pdfFile);
  } else {
    console.error('PDF not generated within timeout');
    const files = fs.readdirSync(downloadDir);
    console.error('Download dir contents:', files);
    await browser.close();
    process.exit(3);
  }

  await browser.close();
  process.exit(0);
})().catch((err) => {
  console.error('Error running test script:', err);
  process.exit(1);
});
