import { test, expect, Locator } from '@playwright/test';

test("Verify CPU load in Dynamic table", async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");

    const table: Locator = page.locator('table.table tbody');
    const tableHeading: Locator = page.locator('table.table thead tr th');
    await expect(table).toBeVisible();

    //Select all the rows, find the number of rows
    const rows:Locator[] = await table.locator('tr').all();
    console.log("number of rows in a table:", rows.length);
    expect(rows).toHaveLength(4);

    const percentage = page.getByText('Chrome CPU: ');

    //Step1. For chrome process get the cpu load.
    //Read each row to check the chrome presence
    let CPU = ""

    for(const row of rows){
        if(await (row.locator('td').first().innerText())=='Chrome'){
            CPU = await row.locator('td:has-text("%")').innerText();
            break;
        }
    }

    console.log(CPU);
    
    expect(await percentage.innerText()).toContain(CPU);

})