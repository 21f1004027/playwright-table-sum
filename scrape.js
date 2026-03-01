const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const seeds = [19,20,21,22,23,24,25,26,27,28];

  let grandTotal = 0;

  for (let seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    console.log("Visiting:", url);

    await page.goto(url);

    // Wait for table to load (important for dynamic content)
    await page.waitForSelector("table");

    const sum = await page.evaluate(() => {
      let total = 0;

      const tables = document.querySelectorAll("table");

      tables.forEach(table => {
        const cells = table.querySelectorAll("td");

        cells.forEach(cell => {
          const num = parseFloat(cell.innerText);
          if (!isNaN(num)) {
            total += num;
          }
        });
      });

      return total;
    });

    console.log(`Seed ${seed} total:`, sum);
    grandTotal += sum;
  }

  console.log("=================================");
  console.log("FINAL GRAND TOTAL:", grandTotal);
  console.log("=================================");

  await browser.close();
})();
