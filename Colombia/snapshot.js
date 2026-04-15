const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({headless: "new"});
  const page = await browser.newPage();
  await page.setViewport({ width: 600, height: 4000, deviceScaleFactor: 2 });
  
  await page.goto("file:///Users/bazan/Manager-paginas.web-antigravity/Presentacion_Paquetes_2026/Colombia/index.html", {waitUntil: 'networkidle0'});
  
  await page.addStyleTag({
    content: `
      .slide:not(#slide-7) { display: none !important; }
      .slide-nav { display: none !important; }
      #slide-7 {
        position: relative !important;
        height: auto !important;
        overflow: visible !important;
        padding-top: 50px !important;
        padding-bottom: 50px !important;
      }
      .pricing-grid {
        display: flex !important;
        flex-direction: column !important;
        gap: 30px !important;
        width: 100% !important;
      }
    `
  });
  
  await new Promise(r => setTimeout(r, 1000));
  
  let targetElement = await page.$('.pricing-grid');
  if(!targetElement) targetElement = await page.$('body');
  
  await targetElement.screenshot({path: '/Users/bazan/Manager-paginas.web-antigravity/Presentacion_Paquetes_2026/Colombia/colombia_prices_fixed_layout.png'});
  
  await browser.close();
  console.log("Screenshot saved!");
})();
