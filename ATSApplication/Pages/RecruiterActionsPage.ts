import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { TestData } from "../Testdata/TestData";

export class RecruiterActionsPage extends BasePage {
  constructor(page: Page) { super(page); }

  private async selectOption(selector: string, value: string) {
    const dropdown = this.page.locator(selector);
    await dropdown.waitFor({ state: 'visible' });
    await dropdown.locator('option').filter({ hasText: value }).first().waitFor({ state: 'attached' });
    await dropdown.selectOption({ label: value });
  }

  async clickRecruiterActions() {
    await this.page.locator("a[href='#'][role='button']").filter({ hasText: 'Recruiter Actions' }).click({ force: true });
  }
  async clickCandidateList() { 
    await this.page.locator("a[href='/Candidate/Index']").click({ force: true });
    await this.waitForUrlMatch(/\/Candidate\/Index/i);
  }
  async clickMoveToAid() {
    await this.page.locator("a[href='/Candidate/MoveToAid']").click({ force: true });
    await this.waitForUrlMatch(/\/Candidate\/MoveToAid/i);
  }
  async clickNdfDownload() {
    await this.page.locator("a[href='/Candidate/NEDFList']").evaluate((element) => (element as HTMLAnchorElement).click());
    await this.waitForUrlMatch(/\/Candidate\/NEDFList/i);
  }

  async searchCandidateListFilters() {
    const testData = TestData.candidateList;

    await this.fillByPlaceholderOrLabel('#txtSrchName', testData.name);
    await this.fillByPlaceholderOrLabel('#txtSrchEmail', testData.email);
    await this.fillByPlaceholderOrLabel('#txtSrchPhone', testData.phone);
    await this.selectOption('#ddlLocation', testData.location);
    await this.selectOption('#ddlSrchStatus', testData.status);
    await this.setDate('#txtDtpFrom', testData.dateFrom);
    await this.setDate('#txtDtpTo', testData.dateTo);
    await this.selectOption('#ddlSortBy', testData.sortBy);
    await this.page.locator('#btnSearch').click({ force: true });
  }

  async fillMoveToAidFilters() {
    const testData = TestData.moveCandidateToAid;

    await this.setDate('#dtpTrainingDate', testData.trainingStartDate);
    await this.selectOption('#ddlCampaign', testData.department);
    await this.selectOption('#ddlNewTrainingClass', testData.campaign);
    await this.selectOption('#ddlLocation', testData.location);
    await this.selectOption('#ddlSortBy', testData.sortBy);
    await this.clickButtonByText('View');
  }

  async fillNdfDownloadFilters() {
    const testData = TestData.newEmployeeList;

    await this.fillByPlaceholderOrLabel('#txtSrchName', testData.name);
    await this.setDate('#txtDtpFrom', testData.trainingDateFrom);
    await this.setDate('#txtDtpTo', testData.trainingDateTo);
    await this.page.locator('#btnSearch').click({ force: true });
    await this.page.locator('#btnDownloadAll').click({ force: true });
  }

  async verifyCandidateListPage() {
    await expect(this.page).toHaveURL(/Candidate|Recruiter/i);
  }
}
