import { When, Then, Given } from "@cucumber/cucumber";
import { CustomWorld } from "../Support/CustomWorld";
import { LoginPage } from "../Pages/LoginPage";
import { DashboardPage } from "../Pages/DashboardPage";
import { VacancyManagementPage } from "../Pages/VacancyPage";
import { RecruiterActionsPage } from "../Pages/RecruiterActionsPage";
import { TrainingPage } from "../Pages/TrainingPage";
import { UserManagementPage } from "../Pages/UserManagementPage";
import { ReportPage } from "../Pages/ReportPage";
import { LogoutPage } from "../Pages/LogoutPage";
import { TestData } from "../Testdata/TestData";

let dashboardPage: DashboardPage;
let vacancyPage: VacancyManagementPage;
let recruiterPage: RecruiterActionsPage;
let trainingPage: TrainingPage;
let userPage: UserManagementPage;
let reportPage: ReportPage;
let logoutPage: LogoutPage;

Given("user is logged into ATS application", async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.launchApplication(TestData.application.url);
  await loginPage.login(TestData.user.username, TestData.user.password);
  await this.page.waitForLoadState("networkidle", { timeout: 30000 });
});

When("click on dashboard page", async function (this: CustomWorld) {
  dashboardPage = new DashboardPage(this.page);
  await dashboardPage.clickDashboardPage();
});

Then("display the dashboard page", async function () {
  await dashboardPage.verifyDashboardPage();
});

When("click on Vacancy Management", async function (this: CustomWorld) {
  vacancyPage = new VacancyManagementPage(this.page);
  await vacancyPage.clickVacancyManagement();
});

When("click on vacancy list page", async function () {
  await vacancyPage.clickVacancyListPage();
});

Then("search any Title", async function () {
  await vacancyPage.searchTitle(TestData.vacancy.title);
});

Then("search Department", async function () {
  await vacancyPage.searchDepartment(TestData.vacancy.department);
});

Then("search Location", async function () {
  await vacancyPage.searchLocation(TestData.vacancy.location);
});

When("click on search vacancy button", async function () {
  await vacancyPage.clickSearchButton();
});

Then("successfully completed Vacancy Management and displayed", async function () {
  await vacancyPage.verifyVacancyManagementPage();
});

When("click on Recruiter Actions menu", async function (this: CustomWorld) {
  recruiterPage = new RecruiterActionsPage(this.page);
  await recruiterPage.clickRecruiterActions();
});

When("click on candidate list page", async function (this: CustomWorld) {
  await recruiterPage.clickCandidateList();
});

Then("search candidate list filters", async function (this: CustomWorld) {
  await recruiterPage.searchCandidateListFilters();
});

When("click on Recruiter Actions again", async function (this: CustomWorld) {
  await recruiterPage.clickRecruiterActions();
});

When("click on move to AID page", async function (this: CustomWorld) {
  await recruiterPage.clickMoveToAid();
});

Then("fill move to AID filters", async function (this: CustomWorld) {
  await recruiterPage.fillMoveToAidFilters();
});

When("click on Recruiter Actions from AID page", async function (this: CustomWorld) {
  await recruiterPage.clickRecruiterActions();
});

When("click on NEDF Download page", async function (this: CustomWorld) {
  await recruiterPage.clickNdfDownload();
});

Then("fill NDF download filters", async function (this: CustomWorld) {
  await recruiterPage.fillNdfDownloadFilters();
});

When("click on Training page", async function (this: CustomWorld) {
  trainingPage = new TrainingPage(this.page);
  await trainingPage.clickTrainingPage();
});

When("click on create class page", async function (this: CustomWorld) {
  await trainingPage.clickCreateClassPage();
});

Then("verify create class page", async function (this: CustomWorld) {
  await trainingPage.verifyCreateClassPage();
});

When("click on Training page again", async function (this: CustomWorld) {
  await trainingPage.clickTrainingPage();
});

When("click on search class page", async function (this: CustomWorld) {
  await trainingPage.clickSearchClassPage();
});

Then("fill training search filters", async function (this: CustomWorld) {
  await trainingPage.fillSearchClassFilters();
});

When("click on User Management page", async function (this: CustomWorld) {
  userPage = new UserManagementPage(this.page);
  await userPage.clickUserManagementPage();
});

When("click on create user page", async function (this: CustomWorld) {
  await userPage.clickCreateUserPage();
});

Then("verify create user page", async function (this: CustomWorld) {
  await userPage.verifyCreateUserPage();
});

When("click on User Management again", async function (this: CustomWorld) {
  await userPage.clickUserManagementPage();
});

When("click on user list page", async function (this: CustomWorld) {
  await userPage.clickUserListPage();
});

Then("search user list filters", async function (this: CustomWorld) {
  await userPage.searchUserListFilters();
});

When("click on Template List page", async function (this: CustomWorld) {
  await userPage.clickTemplateListPage();
});

Then("search template list filters", async function (this: CustomWorld) {
  await userPage.searchTemplateListFilters();
});

When("click on report page", async function (this: CustomWorld) {
  reportPage = new ReportPage(this.page);
  await reportPage.clickReportPage();
});

Then("verify report page", async function (this: CustomWorld) {
  await reportPage.verifyReportPage();
});

When("click on Candidate Application Report page", async function (this: CustomWorld) {
  await reportPage.clickCandidateApplicationReport();
});

Then("fill candidate application report filters", async function (this: CustomWorld) {
  await reportPage.fillCandidateApplicationReportFilters();
});

When("click on export report button", async function (this: CustomWorld) {
  await reportPage.clickExport();
});

When("click on reset report button", async function (this: CustomWorld) {
  await reportPage.clickReset();
});

When("click on report page again", async function (this: CustomWorld) {
  await reportPage.clickReportPage();
});

When("click on Vacancy Data page", async function (this: CustomWorld) {
  await reportPage.clickVacancyDataPage();
});

Then("fill vacancy data report filters", async function (this: CustomWorld) {
  await reportPage.fillVacancyDataReportFilters();
});

When("click on ATS Monthly Report page", async function (this: CustomWorld) {
  await reportPage.clickAtsMonthlyReport();
});

Then("fill ATS monthly report filters", async function (this: CustomWorld) {
  await reportPage.fillAtsMonthlyReportFilters();
});

When("click on Candidate Referral Report page", async function (this: CustomWorld) {
  await reportPage.clickCandidateReferralReport();
});

Then("fill candidate referral report filters", async function (this: CustomWorld) {
  await reportPage.fillCandidateReferralReportFilters();
});

When("click on Candidate Interview Report page", async function (this: CustomWorld) {
  await reportPage.clickCandidateInterviewReport();
});

Then("fill candidate interview report filters", async function (this: CustomWorld) {
  await reportPage.fillCandidateInterviewReportFilters();
});

When("click on Interview Details By Interviewer Report page", async function (this: CustomWorld) {
  await reportPage.clickInterviewDetailsByInterviewerReport();
});

Then("fill interviewer report filters", async function (this: CustomWorld) {
  await reportPage.fillInterviewerReportFilters();
});

When("click on Interview Details Candidate Hired Status By Emp Location Report page", async function (this: CustomWorld) {
  await reportPage.clickInterviewHiredStatusReport();
});

Then("fill hired status report filters", async function (this: CustomWorld) {
  await reportPage.fillHiredStatusReportFilters();
});

When("click on username menu", async function (this: CustomWorld) {
  logoutPage = new LogoutPage(this.page);
  await logoutPage.clickUsernameMenu();
});

When("click on logout button", async function (this: CustomWorld) {
  await logoutPage.clickLogoutButton();
});

Then("close the browser", async function (this: CustomWorld) {
  await logoutPage.closeBrowser();
});
