import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { TestData } from "../Testdata/TestData";

export class UserManagementPage extends BasePage {
  constructor(page: Page) { super(page); }

  async clickUserManagementPage() { await this.clickByText('User Management'); }
  async clickCreateUserPage() { await this.clickByText('Create User'); }
  async clickUserListPage() {
    await this.page.locator("a[href='/User/Index']").filter({ hasText: 'Users List' }).evaluate((element) => (element as HTMLAnchorElement).click());
    await this.waitForUrlMatch(/\/User\/Index/i);
  }
  async clickTemplateListPage() {
    await this.page.locator("a[href='/InterviewGuide/TemplateList']").evaluate((element) => (element as HTMLAnchorElement).click());
    await this.waitForUrlMatch(/\/InterviewGuide\/TemplateList/i);
  }

  async verifyCreateUserPage() {
    await expect(this.page).toHaveURL(/User|Create/i);
  }

  async searchUserListFilters() {
    const testData = TestData.userManagement.userList;
    
    await this.fillByPlaceholderOrLabel("input[placeholder*='Username'], input[aria-label*='Username']", testData.username).catch(() => {});
    await this.fillByPlaceholderOrLabel("input[placeholder*='First Name'], input[aria-label*='First Name']", testData.firstName).catch(() => {});
    await this.fillByPlaceholderOrLabel("input[placeholder*='Last Name'], input[aria-label*='Last Name']", testData.lastName).catch(() => {});
    await this.fillByPlaceholderOrLabel("input[placeholder*='Email'], input[aria-label*='Email']", testData.email).catch(() => {});
    const mobileField = this.page.locator("input[placeholder*='Mobile'], input[aria-label*='Mobile']");
    if (await mobileField.count()) {
      await mobileField.first().fill(testData.mobile);
    }
    await this.clickButtonByText('Search').catch(() => {});
  }

  async searchTemplateListFilters() {
    const testData = TestData.userManagement.templateList;

    const templateName = this.page.locator("input[placeholder*='Template Name'], input[aria-label*='Template Name']");
    if (await templateName.count()) {
      await templateName.first().fill(testData.templateName);
    }
    const startDate = this.page.locator("input[placeholder*='Start Date'], input[aria-label*='Start Date']");
    if (await startDate.count()) {
      await startDate.first().fill(testData.createdFrom);
    }
    const endDate = this.page.locator("input[placeholder*='End Date'], input[aria-label*='End Date']");
    if (await endDate.count()) {
      await endDate.first().fill(testData.createdTo);
    }
    await this.clickButtonByText('Search').catch(() => {});
  }
}
