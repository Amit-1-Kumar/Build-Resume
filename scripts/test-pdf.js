const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function run() {
  const previewUrl = process.env.PREVIEW_URL || 'http://localhost:4174/preview';
  const downloadDir = path.resolve(__dirname, '../tmp-downloads');
  if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir, { recursive: true });

  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();

  // Enable downloads to the specified folder
  const client = await page.target().createCDPSession();
  await client.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: downloadDir });

  console.log('Navigating to', previewUrl);
  await page.goto(previewUrl, { waitUntil: 'networkidle2' });

  // Wait for resume-preview element to ensure page rendered
  await page.waitForSelector('#resume-preview', { timeout: 10000 });

  // Find the Download PDF button by its text and click it
  const [btn] = await page.$x("//button[contains(., 'Download PDF') or contains(., '📥 Download PDF')]");
  if (!btn) {
    console.error('Download button not found on the page');
    await browser.close();
    process.exit(2);
  }

  console.log('Clicking Download PDF button...');
  await btn.click();

  // Wait for the PDF file to appear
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
}

run().catch((err) => {
  console.error('Error running test script:', err);
  process.exit(1);
});
