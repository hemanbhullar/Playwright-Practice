import{test, expect, Locator} from '@playwright/test';

test("static web table", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator = page.locator('table[name="BookTable"] tbody');

    await expect(table).toBeVisible();

    //1) count number of rows in a table
    const rows:Locator = table.locator("tr"); //returns all the rows including heade //This is called chaining of locator

    await expect(rows).toHaveCount(7);

    const rowCount:number = await rows.count();

    console.log("number of row count: ", rowCount);

    expect(rowCount).toBe(7);

    //2) count number of headers/columns

    const columns:Locator = rows.locator("th");
    await expect(columns).toHaveCount(4);

    console.log("number of columns", await columns.count());

    //3rd Read all the data from the second row
    const secondRowCells:Locator = rows.nth(2).locator("td");

    const secondRowTexts:string[] = await secondRowCells.allInnerTexts();

    console.log(secondRowTexts);

    //4th Real all the data from the table(exclude the header)

    const RowsLocators:Locator[] = await rows.all();

    for(let locatorOfRows of RowsLocators.slice(1)){
        const rowCells:Locator = locatorOfRows.locator("td");

        const rowTexts: string[] = await rowCells.allInnerTexts();

        console.log(rowTexts.join('\t'));
    }

    //5.) Capture book name based upon author name Mukesh
    const MukeshBooks: string[] = [];
for(let locatorOfRows of RowsLocators.slice(1)){
        const rowCells:Locator = locatorOfRows.locator("td");

        const rowTexts: string[] = await rowCells.allInnerTexts();

        if(rowTexts[1]=='Mukesh'){
            console.log("Mukesh Book: ", rowTexts[0]);
            MukeshBooks.push(rowTexts[0]);
        }
    }

    expect(MukeshBooks).toHaveLength(2);

    //6. Total Price of books
    let TotalPrice = 0;
    for(let locatorOfRows of RowsLocators.slice(1)){
        const rowCells:Locator = locatorOfRows.locator("td");

        const rowTexts: string[] = await rowCells.allInnerTexts();

        TotalPrice+=parseInt(rowTexts[3]);
    }

    console.log(TotalPrice);



})