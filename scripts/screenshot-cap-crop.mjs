import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Users/playy/.cache/puppeteer/chrome/win64-145.0.7632.77/chrome-win64/chrome.exe',
    headless: true
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));

  const el = await page.$('#capabilities');
  const box = await el.boundingBox();

  await page.screenshot({
    path: 'C:/sempreo/website/temporary screenshots/screenshot-cap-crop.png',
    clip: {
      x: box.x,
      y: box.y,
      width: box.width,
      height: box.height
    }
  });

  await browser.close();
  console.log('Done. Box:', JSON.stringify(box));
})();
