# OrangeHRM Recruitment Candidates Test Plan

## Application Overview

Five independent Playwright test cases for the OrangeHRM Recruitment > Candidates module at /web/index.php/recruitment/viewCandidates. The page redirects unauthenticated users to login. After login, the Candidates list exposes filters for job title, vacancy, hiring manager, status, candidate name, keywords, application date range, and method of application; it displays a candidates table and an Add action. The Add Candidate form has required first name, last name, and email fields, plus optional vacancy, contact number, resume, keywords, application date, notes, and consent. The plan follows skills.md: JavaScript, Page Object Model, semantic locators, independent tests, externalized credentials/data, web-first assertions, and no fixed waits. Use an isolated test tenant or remove test data created by the positive case; do not leave candidate records in the shared public demo.

## Test Scenarios

### 1. Recruitment Candidates

**Seed:** `tests/seed.spec.ts`

#### 1.1. Displays the candidate list and search controls

**File:** `tests/recruitment/candidates-list.spec.js`

**Steps:**
  1. Start with a fresh authenticated session, navigate to the Recruitment > Candidates page, and ensure no search filters are applied.
    - expect: The Candidates heading is visible.
    - expect: The Job Title, Vacancy, Hiring Manager, Status, Candidate Name, Keywords, Date of Application, and Method of Application filters are available.
    - expect: The Search, Reset, and Add controls are visible.
    - expect: The table exposes Vacancy, Candidate, Hiring Manager, Date of Application, Status, and Actions columns.
  2. On the blank test dataset, inspect the results area.
    - expect: The page shows its empty-state message (No Records Found) without a loading error.

#### 1.2. Adds a candidate with valid required details

**File:** `tests/recruitment/add-candidate.spec.js`

**Steps:**
  1. Start with a fresh authenticated session and an isolated test dataset. Open Recruitment > Candidates and select Add.
    - expect: The Add Candidate form is displayed.
  2. Enter a unique generated first name, last name, and syntactically valid unique email address. Leave optional fields blank, then select Save.
    - expect: The candidate is saved successfully and the UI confirms the saved candidate, either on its details view or in the candidates list.
    - expect: No required-field or email validation error is shown.
  3. Remove the uniquely generated candidate using the supported UI cleanup path, or reset the isolated test dataset.
    - expect: The test leaves no candidate data behind.

#### 1.3. Requires first name, last name, and email

**File:** `tests/recruitment/add-candidate-validation.spec.js`

**Steps:**
  1. Start with a fresh authenticated session and open the Add Candidate form.
    - expect: The form is displayed with no candidate data entered.
  2. Select Save without filling any fields.
    - expect: Required validation messages appear for First Name, Last Name, and Email.
    - expect: The candidate is not saved and the form remains open.

#### 1.4. Rejects a malformed candidate email address

**File:** `tests/recruitment/add-candidate-invalid-email.spec.js`

**Steps:**
  1. Start with a fresh authenticated session and open the Add Candidate form.
    - expect: The form is displayed.
  2. Enter valid first and last names, enter a malformed email such as 'not-an-email', and select Save.
    - expect: An email-format validation message is shown.
    - expect: The form remains open and no candidate is created.

#### 1.5. Searches for a candidate that does not exist and resets filters

**File:** `tests/recruitment/candidate-search.spec.js`

**Steps:**
  1. Start with a fresh authenticated session on the Candidates page and a blank test dataset.
    - expect: The candidate search filters are clear.
  2. Enter a unique, nonexistent candidate name in Candidate Name and select Search.
    - expect: The results show No Records Found.
    - expect: No unrelated candidate is returned.
  3. Select Reset.
    - expect: Candidate Name and other search fields return to their default blank or '-- Select --' values.
    - expect: The page returns to the unfiltered candidate list state.
