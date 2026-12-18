import{test, expect, Locator, Page} from '@playwright/test';


async function selectDate(page: Page, targetYear: string, targetMonth: string, targetDate: string, isFuture: boolean) {
    const monthElement: Locator = page.locator('.ui-datepicker-month');
    const yearElement: Locator = page.locator('.ui-datepicker-year');

    // Some datepickers show month/year as <select> dropdowns instead of plain text.
    // textContent() of a <select> returns ALL options joined ("JanFeb...Dec"), so it never matches.
    const isDropdown = await monthElement.evaluate(el => el.tagName === 'SELECT');

    if(isDropdown) {
        // Fail fast with a clear message if the year isn't in the dropdown
        // (otherwise selectOption just waits until the test times out)
        const availableYears = await yearElement.locator('option').allTextContents();
        if(!availableYears.includes(targetYear)) {
            throw new Error(`Year ${targetYear} not available. Range: ${availableYears[0]} - ${availableYears[availableYears.length - 1]}`);
        }

        // Pick year first, then month (option labels are "Jan", "Feb", ...)
        await yearElement.selectOption(targetYear);
        await monthElement.selectOption({ label: targetMonth });
    }
    else {
        while(true) {
            const currentMonth = await monthElement.textContent();
            const currentYear = await yearElement.textContent();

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

test('Dummy Ticket Booking', async ({page}) => {
    await page.goto("https://www.dummyticket.com/dummy-ticket-for-visa-application/");

    const dummyTicket: Locator = page.locator('#product_549');

    await dummyTicket.scrollIntoViewIfNeeded();
    await expect(dummyTicket).toBeVisible();

    await dummyTicket.click();

    const firstName: Locator = page.locator('#travname');
    const lastName: Locator = page.locator('#travlastname')
    const dateOfBirth: Locator = page.locator('#dob');

    const Year = "2001";
    const Month = "Dec";
    const Date = "25";

    await firstName.fill("John");
    await lastName.fill("Doe");

    await dateOfBirth.click();
    
    await selectDate(page, Year, Month, Date, false);

    expect(await dateOfBirth.inputValue()).toBe(`${Date}/12/${Year}`);

    // There is no element with id="male"; use the radio's accessible name instead.
    // exact: true is needed, otherwise "Male" also matches "Female".
    const maleGenderRadio: Locator = page.getByRole('radio', { name: 'Male', exact: true });

    const travelType: Locator = page.locator('#traveltype_1')

    await maleGenderRadio.check();

    await travelType.check();

    const fromCity: Locator = page.locator('#fromcity');
    const toCity: Locator = page.locator('#tocity');
    const departureDate: Locator = page.locator('#departon');
    const additionalinfo: Locator = page.locator('#notes');


    await fromCity.fill("New York");
    await toCity.fill("Los Angeles");
    
    const departureYear = "2027";
    const departureMonth = "Jan";
    const departureDateValue = "15";
   
    await departureDate.click();
    await selectDate(page, departureYear, departureMonth, departureDateValue, true);

    await additionalinfo.fill("Need Visa as soon as possible");


    expect(await departureDate.inputValue()).toBe(`${departureDateValue}/01/${departureYear}`);


    const purposeOfTicket: Locator = page.locator("//p[@id='reasondummy_field']//span[@role='combobox']")

    // The options appear in a popup elsewhere on the page, not inside the combobox span,
    // so search from page, not from purposeOfTicket.
    const purposeOption: Locator = page.getByRole('option', { name: 'Visa application', exact: true });

    await purposeOfTicket.click();
    await purposeOption.click();

    const appointmentDate: Locator = page.locator('#appoinmentdate');

    const appointmentYear = "2027"; // the year dropdown only goes up to 2027
    const appointmentMonth = "Feb";
    const appointmentDateValue = "20";
    
    await appointmentDate.click();
    await selectDate(page, appointmentYear, appointmentMonth, appointmentDateValue, true);

    const deliveryMethod: Locator = page.locator('#deliverymethod_1')
    await deliveryMethod.check();
    expect(await deliveryMethod.isChecked()).toBeTruthy();

    const billingAddress: Locator = page.locator('#billing_email');
    await billingAddress.fill("john.doe@example.com");

    const phoneNumber: Locator = page.locator('#billing_phone');
    await phoneNumber.fill("1234567890");

    const billingCountry: Locator = page.locator('#select2-billing_country-container');
    await billingCountry.click();

    const countryOption: Locator = page.locator('//li[@role="option"][text()="Canada"]');
    await countryOption.click();

    const billingAddress1: Locator = page.locator('#billing_address_1');
    await billingAddress1.fill("123 Main St");

    const billingAddress2: Locator = page.locator('#billing_address_2');
    await billingAddress2.fill("Apartment 4B");

    const billingCity: Locator = page.locator('[name="billing_city"]')
    await billingCity.fill("Toronto");

    await page.waitForTimeout(5000);

    // #product_549 is the radio button at the top of the page - it has no children.
    // Name, price and total live in the order summary table at the bottom instead.
    const productRow: Locator = page.getByRole('row', { name: /Dummy ticket for Visa Application/ });
    await expect(productRow).toBeVisible();

    const productName: Locator = productRow.getByRole('cell').first();
    const productPrice: Locator = productRow.getByRole('cell').last();

    const productNameText = (await productName.textContent())?.trim();
    const productPriceText = (await productPrice.textContent())?.trim() ?? '';

    console.log(`Product Name: ${productNameText}`);
    console.log(`Product Price: ${productPriceText}`);

    const orderTotal: Locator = page.getByRole('row', { name: /Order Total/ }).getByRole('cell');
    const orderTotalText = (await orderTotal.textContent())?.trim();
    console.log(`Order Total: ${orderTotalText}`);

    // Compare text with text (not with a Locator), using a web-first assertion that retries
    await expect(orderTotal).toHaveText(productPriceText);

    await page.waitForTimeout(5000);





})