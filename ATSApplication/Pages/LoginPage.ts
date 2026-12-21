import { Page, expect } from "@playwright/test";

export class LoginPage {

    constructor(private page: Page) {}

    private txtUsername = "#Username";
    private txtPassword = "#Password";
    private btnLogin = "button[type='submit'], button:has-text('Login'), input[type='submit']";

    async launchApplication(url: string) {
        await this.page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
        await this.page.locator(this.txtUsername).waitFor({ state: "visible", timeout: 30000 });
    }

    async enterUsername(username: string) {
        const field = this.page.locator(this.txtUsername);
        await field.waitFor({ state: "visible", timeout: 30000 });
        await field.fill(username);
    }

    async enterPassword(password: string) {
        const field = this.page.locator(this.txtPassword);
        await field.waitFor({ state: "visible", timeout: 30000 });
        await field.fill(password);
    }

    async clickLoginButton() {
        const loginButton = this.page.locator(this.btnLogin).first();
        await loginButton.waitFor({ state: "visible", timeout: 30000 });
        await loginButton.click({ force: true });
    }

    async login(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
        await this.page.waitForURL(/Dashboard|Home|dashboard|home/i, { timeout: 60000 }).catch(async () => {
            await this.page.waitForLoadState("networkidle", { timeout: 30000 });
        });
    }

    async verifyLoginSuccess() {
        await expect(this.page).not.toHaveURL(/login/i);
    }
}