import { Page, expect } from "@playwright/test";

export class DashboardPage {

    constructor(private page: Page) {}

    private dashboardMenu = "span:has-text('Dashboard'), a:has-text('Dashboard')";

    async clickDashboardPage() {
        const dashboard = this.page.locator(this.dashboardMenu).first();

        if (await dashboard.count()) {
            await dashboard.waitFor({ state: "visible", timeout: 30000 }).catch(() => null);
            await dashboard.click({ force: true }).catch(() => null);
        }

        await this.page.waitForURL(/Dashboard/i, { timeout: 30000 }).catch(() => null);
    }

    async verifyDashboardPage() {
        await expect(this.page).toHaveURL(/Dashboard/i);
    }
}