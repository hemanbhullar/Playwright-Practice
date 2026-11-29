import {test, expect, Locator} from '@playwright/test';

test("Comparing methods", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");

    const products:Locator = page.locator('.product-title');

    //1) innerText() vs textContent()
    // console.log(await products.nth(1).innerText());
    // console.log(await products.nth(1).textContent());

    const count = await products.count();

    for(let i=0; i<count; i++){
        // const productName:string = await products.nth(i).innerText(); // Eliminate white spaces and line breaks
        const productName:string|null = await products.nth(i).textContent(); //Extracts text hiden, white spaces and line breaks etc.



        // const productNames = (await products.allTextContents()).map(items => items.trim());

        console.log(productName?.trim());
    }

    //2. Difference between allInnerText vs allTextContent
    console.log("Comparing allInnerText() vs allTextContent()")
    const productName1: string[] = await products.allInnerTexts();

    console.log(productName1);

    console.log("allTextContent will extracts hidden text, while spaces and line break in a group ")
    const productName2:string[] = await products.allTextContents();

    console.log("All Text Content", productName2);


    //3. all() function is used to get all the locators of the locator
    const productsLocators:Locator[] = await products.all();
    console.log(productsLocators);

})