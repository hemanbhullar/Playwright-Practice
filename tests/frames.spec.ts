import {test, expect} from "@playwright/test";

test("frames demo", async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame1 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1"});

    const frame2 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_2"});

    const frame3 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_3"});

    const frame4 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_4"});

    const frame5 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_5"});
    
    const innerframe5link = page.frameLocator('[src*="frame_5.html"]').getByRole('link')



    await frame1?.fill("[name='mytext1']", "Heman 1");
    await frame2?.fill("[name='mytext2']", "Heman 2");
    await frame3?.fill("[name='mytext3']", "Heman 3");
    await frame4?.fill("[name='mytext4']", "Heman 4");
    await frame5?.fill("[name='mytext5']", "Welcome");

    await innerframe5link.click();



    await page.waitForTimeout(4000);
})