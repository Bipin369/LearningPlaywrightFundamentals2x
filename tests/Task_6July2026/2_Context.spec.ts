import { test } from "@playwright/test";

test("opens the cart and bank in separate contexts", async ({ browser }) => {

    // Context 1
    const ttaLogin = await browser.newContext();
    const context1 = await ttaLogin.newPage();
    await context1.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    console.log("TTA Login");



    // Context 2
    const ttaBank = await browser.newContext();
    const context2 = await ttaBank.newPage();
    await context2.goto("https://tta-bank-digital-973242068062.us-west1.run.app/");
    console.log("TTA Bank");


    await context1.close();
    await context2.close();
});