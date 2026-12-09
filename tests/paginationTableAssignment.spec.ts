import { test, expect, Locator } from '@playwright/test';

test('Read and print data from a table and also checkbox checked the reading data', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator = page.locator("#productTable tbody");
    const rows:Locator[] = await table.locator('tr').all();

    const pagination:Locator[] = await page.locator('#pagination li').all();
    console.log("Number of rows in a table: ", rows.length);
    expect(rows).toHaveLength(5);

    //paginate and read data from the active page
    const activePage = page.locator('#pagination li a.active');
    let pageNumber = await activePage.innerText();
    console.log("Currently on page: ", pageNumber);


    while(pageNumber) {
        for(const row of rows) {
            const Name = await row.locator('td').nth(1).innerText();
            const Price = await row.locator('td').nth(2).innerText();
            const checkbox:Locator = row.locator('td input[type="checkbox"]');
            await checkbox.check();
            console.log("Name: ", Name, "Price: ", Price);
        }
        await pagination[parseInt(pageNumber)].locator('a').click();
        const newActivePage = page.locator('#pagination li a.active');
        pageNumber = await newActivePage.innerText();
        if(pageNumber==='4'){
            break;
        }
    }

})