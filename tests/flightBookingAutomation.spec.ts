import {test, expect, Locator} from '@playwright/test';


test('Flight Booking Automation', async ({page}) => {
    await page.goto("https://blazedemo.com/");

    await page.selectOption('select[name="fromPort"]', 'Boston');
    await page.selectOption('select[name="toPort"]', 'London');

    await page.click('input[type="submit"]');

    const flightsTable: Locator = page.locator('table.table tbody');
    const rows: Locator[] = await flightsTable.locator('tr').all();

    console.log("Number of available flights: ", rows.length);
    expect(rows).toHaveLength(5);

    const prices: string[] = [];

    for (const row of rows) {
        const airline = await row.locator('td').nth(0).innerText();
        const flightNumber = await row.locator('td').nth(1).innerText();
        const price = await row.locator('td').nth(5).innerText();
        prices.push(price);
        console.log(`Airline: ${airline}, Flight Number: ${flightNumber}, Price: ${price}`);
    }

    const minPrice = Math.min(...prices.map(price => parseFloat(price.replace('$', ''))));
    console.log("Minimum Price: ", minPrice);

    for (const row of rows) {
        const price = await row.locator('td').nth(5).innerText();
        if (parseFloat(price.replace('$', '')) === minPrice) {
            await row.locator('td input[type="submit"]').click();
            break;
        }
    }

    const firstNameInput: Locator = page.locator('input[name="inputName"]');
    const addressInput: Locator = page.locator('input[name="address"]');
    const cityInput: Locator = page.locator('input[name="city"]');
    const stateInput: Locator = page.locator('input[name="state"]');
    const zipCodeInput: Locator = page.locator('input[name="zipCode"]');
    const cardTypeSelect: Locator = page.locator('select[name="cardType"]');
    const creditCardNumberInput: Locator = page.locator('input[name="creditCardNumber"]');
    const creditCardMonthInput: Locator = page.locator('input[name="creditCardMonth"]');
    const creditCardYearInput: Locator = page.locator('input[name="creditCardYear"]');
    const nameOnCardInput: Locator = page.locator('input[name="nameOnCard"]');
    const remenberMeCheckbox: Locator = page.locator('input[name="rememberMe"]');
    
    await firstNameInput.fill("John Doe");
    await addressInput.fill("123 Main St");
    await cityInput.fill("New York");
    await stateInput.fill("NY");
    await zipCodeInput.fill("10001");
    await cardTypeSelect.selectOption("visa");
    await creditCardNumberInput.fill("4111111111111111");
    await creditCardMonthInput.fill("12");
    await creditCardYearInput.fill("2025");
    await nameOnCardInput.fill("John Doe");
    await remenberMeCheckbox.check();

    await page.click('input[type="submit"]');
    
    const confirmationMessage: Locator = page.locator('h1');
    await expect(confirmationMessage).toHaveText("Thank you for your purchase today!");
    console.log("Flight booking completed successfully.");
})