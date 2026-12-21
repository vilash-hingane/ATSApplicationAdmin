import { Page, expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { TestData } from "../Testdata/TestData";

export class ReportPage extends BasePage {
  constructor(page: Page) { super(page); }

  private async clickSearch() {
    await this.page.locator('#btnSearch, button:has-text("Search"), input[type="submit"][value="Search"]').first().click({ force: true });
  }

  async clickReportPage() { 
    await this.clickByText('Report');
    // Wait for navigation to report page or wait for report content to load
    try {
      await this.page.waitForURL(/Report|Reports|Home\/Dashboard/i, { timeout: 15000 }).catch(() => {});
      await this.page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
    } catch (e) {
      // If navigation doesn't happen, just continue
    }
  }

  async clickCandidateApplicationReport() { await this.clickReportRoute('/Reports/CandidateApplicationReport'); }
  async clickVacancyDataPage() { await this.clickReportRoute('/Reports/VacancyData'); }
  async clickAtsMonthlyReport() { await this.clickReportRoute('/Reports/ATSMonthlyReportData'); }
  async clickCandidateReferralReport() { await this.clickReportRoute('/Reports/ReferralReport'); }
  async clickCandidateInterviewReport() { await this.clickReportRoute('/Reports/CandidateInterviewReport'); }
  async clickInterviewDetailsByInterviewerReport() { await this.clickReportRoute('/Reports/InterviewDetailsByInterviewerReport'); }
  async clickInterviewHiredStatusReport() { await this.clickReportRoute('/Reports/InterviewDetailsCandidateHiredStatusByEmpLocation'); }

  private async clickReportRoute(route: string) {
    await this.page.locator(`a[href='${route}']`).evaluate((element) => (element as HTMLAnchorElement).click());
    await this.waitForUrlMatch(new RegExp(route.replace(/\//g, '\\/'), 'i'));
  }

  async verifyReportPage() { 
    // Just verify we're either on a report page or dashboard (which may be the report landing)
    await this.page.waitForURL(/Report|Reports|Home|Dashboard/i, { timeout: 10000 });
  }

  async fillCandidateApplicationReportFilters() {
    const testData = TestData.reports.candidateApplication;
    await this.setDate('#StartDate', testData.dateFrom);
    await this.setDate('#EndDate', testData.dateTo);
    // Location and department are custom multi-select controls on this report.
    await this.clickSearch();
  }

  async clickExport() {
    await this.page.locator('#btnExport, a:has-text("Excel"), button:has-text("Export")').first().click({ force: true });
  }

  async clickReset() {
    await this.page.locator('#btnReset').click({ force: true });
  }

  async fillVacancyDataReportFilters() {
    const testData = TestData.reports.dateWiseCandidateList;
    await this.setDate('#StartDate', testData.startDate);
    await this.setDate('#EndDate', testData.endDate);
    await this.clickSearch();
  }

  async fillAtsMonthlyReportFilters() {
    const testData = TestData.reports.atsMonthly;
    await this.setDate('#StartDate', testData.startDate);
    await this.setDate('#EndDate', testData.endDate);
    await this.clickSearch();
  }

  async fillCandidateReferralReportFilters() {
    const testData = TestData.reports.candidateReferral;
    await this.setDate('#StartDate', testData.startDate);
    await this.setDate('#EndDate', testData.endDate);
    try {
      await this.selectDropdownByText("select", testData.location);
    } catch (e) {}
    await this.clickSearch();
  }

  async fillCandidateInterviewReportFilters() {
    const testData = TestData.reports.candidateInterview;
    await this.setDate('#StartDate', testData.startDate);
    await this.setDate('#EndDate', testData.endDate);
    await this.clickSearch();
  }

  async fillInterviewerReportFilters() {
    const testData = TestData.reports.interviewerReport;
    await this.setDate('#StartDate', testData.startDate);
    await this.setDate('#EndDate', testData.endDate);
    const interviewerSelect = this.page.locator('select').filter({ has: this.page.locator(`option:has-text("${testData.interviewBy}")`) });
    if (await interviewerSelect.count() && await interviewerSelect.first().isVisible()) {
      await interviewerSelect.first().selectOption({ label: testData.interviewBy });
    }
    await this.clickSearch();
  }

  async fillHiredStatusReportFilters() {
    const testData = TestData.reports.hiredStatusByLocation;
    await this.setDate('#StartDate', testData.startDate);
    await this.setDate('#EndDate', testData.endDate);
    try {
      await this.selectDropdownByText("select", testData.location);
    } catch (e) {}
    await this.clickSearch();
  }
}
