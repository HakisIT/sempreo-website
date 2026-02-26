const puppeteer = require('./node_modules/puppeteer');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Users/playy/.cache/puppeteer/chrome/win64-145.0.7632.77/chrome-win64/chrome.exe',
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await sleep(1200);
  await page.evaluate(() => {
    const el = document.querySelector('#demo');
    if (el) el.scrollIntoView();
  });
  await sleep(800);
  const el = await page.$('#demo');
  await el.screenshot({ path: 'temporary screenshots/screenshot-demo-crop2.png' });
  await browser.close();
  console.log('done');
})();
