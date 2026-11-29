import {test, expect, Locator} from '@playwright/test';

test("Read data from all the table pages", async({page}) => {

    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");
    let hasMorePages = true;


    while(hasMorePages){
        const rows = await page.locator("#example tbody tr").all();
        for(let row of rows){
            console.log(await row.innerText());
        }

        const nextButton:Locator = page.getByLabel('Next');
        const isDisabled = page.locator('.dt-paging-button.disabled.next')

        if(await isDisabled.isVisible()){
            hasMorePages = false;
        }else{
            await nextButton.click();
        }

    }

})


test("Filter the rows and check the rows count", async({page}) => {

    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

    const dropdown:Locator = page.getByRole('combobox');

    dropdown.selectOption({label: '25'})

    const rows = page.locator("#example tbody tr");
    
    await expect(rows).toHaveCount(25);
    console.log(await rows.count());

})

test.only("Search for specific data in a table", async({page}) => {

    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

    const searchInput:Locator = page.getByRole('searchbox');

    await searchInput.fill("Office Manager");

     const rows = (await page.locator("#example tbody tr td").allInnerTexts()).join('\t');

     expect(rows).toContain("Office Manage");


})