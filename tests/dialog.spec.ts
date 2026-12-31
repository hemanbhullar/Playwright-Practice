import { test, expect } from '@playwright/test';

test('Simple Dialog', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Register a dialog handler
    page.on('dialog', (dialog) => {
        console.log("Dialog type is:", dialog.type()); // returns type of the dialog
        expect(dialog.type()).toContain('alert');
        console.log("Dialog text", dialog.message()); // returns message from dialog
        expect(dialog.message()).toContain('I am an alert box!');
        dialog.accept()
    });

    await page.locator('#alertBtn').click();

    await page.waitForTimeout(5000);
})


test('Confirm Dialog', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Register a dialog handler
    page.on('dialog', (dialog) => {
        console.log("Dialog type is:", dialog.type()); // returns type of the dialog
        expect(dialog.type()).toContain('confirm');
        console.log("Dialog text", dialog.message()); // returns message from dialog
        expect(dialog.message()).toContain('Press a button!');
        // dialog.accept() //it will close the dialog by accepting
        dialog.dismiss() //it will close the dialog by dismissing
    });

    await page.locator('#confirmBtn').click();
    const text:string = await page.locator('#demo').innerText();

    expect(text).toContain('You pressed Cancel!');


    await page.waitForTimeout(5000);
})


test.only('Prompt Dialog', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Register a dialog handler
    page.on('dialog', (dialog) => {
        console.log("Dialog type is:", dialog.type()); // returns type of the dialog
        expect(dialog.type()).toContain('prompt');
        console.log("Dialog text", dialog.message()); // returns message from dialog
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain("Harry Potter");
        dialog.accept('John') //it will close the dialog by accepting
        // dialog.dismiss() //it will close the dialog by dismissing
    });

    await page.locator('#promptBtn').click();
    const text:string = await page.locator('#demo').innerText();

    expect(text).toContain('Hello John! How are you today?');


    await page.waitForTimeout(5000);
})