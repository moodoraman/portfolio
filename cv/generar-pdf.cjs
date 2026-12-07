// Genera public/files/jose-miguel-cv.pdf a partir de cv/cv.html
// Uso: node cv/generar-pdf.cjs   (requiere Playwright con Chromium)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(__dirname, 'cv.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const out = path.resolve(__dirname, '../public/files/jose-miguel-cv.pdf');
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
  if (process.argv.includes('--png')) {
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.screenshot({ path: process.argv[process.argv.indexOf('--png') + 1], fullPage: true });
  }
  await browser.close();
  console.log('PDF generado:', out);
})();
