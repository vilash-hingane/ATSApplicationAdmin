@ATSFullFlow
Feature: ATS application full flow

Background:
    Given user is logged into ATS application

@Dashboard
Scenario: Verify Dashboard page
    When click on dashboard page
    Then display the dashboard page

@VacancyManagement
Scenario: Verify Vacancy Management page
    When click on Vacancy Management
    And click on vacancy list page
    Then search any Title
    And search Department
    And search Location
    And click on search vacancy button
    Then successfully completed Vacancy Management and displayed

@RecruiterActions
Scenario: Recruiter Actions flow
    When click on Recruiter Actions menu
    And click on candidate list page
    Then search candidate list filters
    And click on Recruiter Actions again
    And click on move to AID page
    Then fill move to AID filters
    And click on Recruiter Actions from AID page
    And click on NEDF Download page
    Then fill NDF download filters

@Training
Scenario: Training flow
    When click on Training page
    And click on create class page
    Then verify create class page
    And click on Training page again
    And click on search class page
    Then fill training search filters

@UserManagement
Scenario: User management flow
    When click on User Management page
    And click on create user page
    Then verify create user page
    And click on User Management again
    And click on user list page
    Then search user list filters
    And click on User Management again
    And click on Template List page
    Then search template list filters

@Report
Scenario: Report flow
    When click on report page
    Then verify report page
    And click on Candidate Application Report page
    Then fill candidate application report filters
    And click on export report button
    And click on reset report button
    And click on report page again
    And click on Vacancy Data page
    Then fill vacancy data report filters
    And click on report page again
    And click on ATS Monthly Report page
    Then fill ATS monthly report filters
    And click on report page again
    And click on Candidate Referral Report page
    Then fill candidate referral report filters
    And click on report page again
    And click on Candidate Interview Report page
    Then fill candidate interview report filters
    And click on report page again
    And click on Interview Details By Interviewer Report page
    Then fill interviewer report filters
    And click on report page again
    And click on Interview Details Candidate Hired Status By Emp Location Report page
    Then fill hired status report filters

@Logout
Scenario: Logout flow
    When click on username menu
    And click on logout button
    Then close the browser
