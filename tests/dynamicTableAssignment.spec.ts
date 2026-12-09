import {test, expect, Locator} from '@playwright/test';

test('Dynamic Table Assignment', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const table: Locator = page.locator("//table[@id='taskTable']");
    
    const rows: Locator[] = await table.locator('#rows tr').all();

    expect(rows).toHaveLength(4);

    const cpuLoad:Locator = page.locator('p:has-text("CPU load of Chrome process: ")');

    const MemorySize:Locator = page.locator('p:has-text("Memory Size of Firefox process:")');

    const ChromeProcess:Locator = page.locator('p:has-text("Network speed of Chrome process: ")');

    const DiskSpace:Locator = page.locator('p:has-text("Disk space of Firefox process: ")');


    await expect(table).toBeVisible();

    console.log("Number of rows in a table: ", rows.length);


    let cpuLoadValue = "";
    let memorySizeValue = "";
    let chromeProcessValue = "";
    let diskSpaceValue = "";

    for(const row of rows) {
        const firstColumnText = await row.locator('td').first().innerText();


        if(firstColumnText === 'Chrome') {
            cpuLoadValue = await row.locator('td:has-text("%")').innerText();
            chromeProcessValue = await row.locator('td:has-text("Mbps")').innerText();
        }
        else if(firstColumnText === 'Firefox') {
            memorySizeValue = await row.locator('td').filter({ hasText: /MB$/ }).innerText();
            diskSpaceValue = await row.locator('td:has-text("MB/s")').innerText();
        }
    }


    console.log("CPU Load of Chrome process: ", cpuLoadValue);
    console.log("Memory Size of Firefox process: ", memorySizeValue);
    console.log("Network speed of Chrome process: ", chromeProcessValue);
    console.log("Disk space of Firefox process: ", diskSpaceValue);

    await expect(cpuLoad).toContainText(cpuLoadValue);
    await expect(MemorySize).toContainText(memorySizeValue);
    await expect(ChromeProcess).toContainText(chromeProcessValue);
    await expect(DiskSpace).toContainText(diskSpaceValue);

})