import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { TestData } from "../Testdata/TestData";

export class TrainingPage extends BasePage {
  constructor(page: Page) { super(page); }

  private async selectOption(selector: string, value: string) {
    const dropdown = this.page.locator(selector);
    await dropdown.waitFor({ state: 'visible' });
    await dropdown.locator('option').filter({ hasText: value }).first().waitFor({ state: 'attached' });
    await dropdown.selectOption({ label: value });
  }

  async clickTrainingPage() { await this.clickByText('Training'); }
  async clickCreateClassPage() { await this.clickByText('Create Class'); }
  async clickSearchClassPage() { 
    try {
      await this.clickByText('Search Class');
    } catch (e) {
      // Try href pattern for hidden link
      await this.page.locator(`a[href*='SearchClass'], a[href*='SearchClasses']`).first().click({ force: true }).catch(() => {
        return this.clickByText('Search Class');
      });
    }
  }

  async verifyCreateClassPage() {
    await expect(this.page).toHaveURL(/Class|Training/i);
  }

  async fillSearchClassFilters() {
    const testData = TestData.training.searchClass;
    
    await this.setDate('#dtpTrainingDate', testData.trainingStartDate);
    await this.selectOption('#ddlTime', testData.reportingTime);
    await this.selectOption('#ddlLocation', testData.location);
    await this.selectOption('#ddlCampaign', testData.department);
    await this.selectOption('#ddlNewTrainingClass', testData.campaign);
    await this.clickButtonByText('View');
  }
}
