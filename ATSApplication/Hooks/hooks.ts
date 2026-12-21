import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { CustomWorld } from "../Support/CustomWorld";

setDefaultTimeout(60000);

Before(async function (this: CustomWorld) {
    console.log("Before Hook Executed");

    this.browser = await chromium.launch({
        headless: false,
        slowMo: 300
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    console.log("Page Created");
});

After(async function (this: CustomWorld) {
    if (this.page) {
        try {
            await this.page.close();
        } catch (error) {
            console.log("Page close skipped:", error);
        }
    }

    if (this.context) {
        try {
            await this.context.close();
        } catch (error) {
            console.log("Context close skipped:", error);
        }
    }

    if (this.browser) {
        try {
            await this.browser.close();
        } catch (error) {
            console.log("Browser close skipped:", error);
        }
    }
});
