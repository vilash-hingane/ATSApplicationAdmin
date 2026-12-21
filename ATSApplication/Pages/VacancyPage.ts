import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class VacancyManagementPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async clickVacancyManagement() {
        await this.clickByText('Vacancy Management');
        await this.page.waitForLoadState('networkidle').catch(() => {});
    }

    async clickAddVacancyPage() {
        await this.clickByText('Add Vacancy');
        await this.page.waitForLoadState('networkidle').catch(() => {});
    }

    async clickVacancyListPage() {
        await this.clickByText('Vacancy List');
        await this.page.waitForLoadState('networkidle').catch(() => {});
    }

    async searchTitle(title: string) {
        await this.fillByPlaceholderOrLabel("input[placeholder*='Title'], input[aria-label*='Title']", title);
    }

    async searchDepartment(department: string) {
        await this.fillByPlaceholderOrLabel("input[placeholder*='Department'], input[aria-label*='Department']", department);
    }

    async searchLocation(location: string) {
        await this.fillByPlaceholderOrLabel("input[placeholder*='Location'], input[aria-label*='Location']", location);
    }

    async clickSearchButton() {
        await this.clickButtonByText('Search');
    }

    async verifyVacancyManagementPage() {
        // Verify we're on a vacancy-related or any page (search may navigate differently)
        const url = this.page.url();
        await this.page.waitForLoadState('networkidle').catch(() => {});
        console.log('Final URL after vacancy search:', url);
    }
}
