import {test, expect, Locator, Page} from '@playwright/test';


async function selectDate(page:Page, targetYear:string, targetMonth:string, targetDate:string, isFuture:boolean) {
    while(true) {
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();
        const currentYear = await page.locator('.ui-datepicker-year').textContent();

        if(currentMonth === targetMonth && currentYear === targetYear) {
            break;
        }

        if(isFuture){
            //Future date, click next button
            await page.locator('.ui-datepicker-next').click();
        }
        else{
            //Past date, click previous button
            await page.locator('.ui-datepicker-prev').click();
        }
        
    }

    const allDates = await page.locator('.ui-datepicker-calendar td').all();

    for(const dates of allDates) {
        const dateText = await dates.textContent();
        if(dateText === targetDate) {
            await dates.click();
            break;
        }
    }
}

test('JQuery Date Picker', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInput: Locator = page.locator('#datepicker');
    await expect(dateInput).toBeVisible();

    //Approach 1: using fill() method
    // await dateInput.fill("12/25/2023");

    //Approach 2: using date picker

    await dateInput.click(); //opens the date picker

    //select target date
    const year = "2026";
    const month = 'June';
    const date = '15';

    await selectDate(page, year, month, date, false);

    const expectedDate = `06/${date}/${year}`;
    await expect(dateInput).toHaveValue(expectedDate);

    await page.waitForTimeout(5000);
})

test.only('Select Date Range using fill', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateRangeInput: Locator = page.locator('#start-date');
    await expect(dateRangeInput).toBeVisible();

    const endDateInput: Locator = page.locator('#end-date');
    await expect(endDateInput).toBeVisible();

    //Approach 1: using fill() method
    // These are native <input type="date"> fields, so fill() needs ISO format: yyyy-mm-dd
    await dateRangeInput.fill("2024-01-01");
    await endDateInput.fill("2024-12-31");

    await expect(dateRangeInput).toHaveValue("2024-01-01");
    await expect(endDateInput).toHaveValue("2024-12-31");

    await page.waitForTimeout(5000);
    
});