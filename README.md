OVERVIEW
This project contains automated UI test written by Playwright + TypeScript, following Page Object Model (POM) pattern.
The main goal of the test is to validate the Member page filtering functionality in OfficeRnD.

TEST SCENARIO
1. Navigate to https://staging.officernd.com/login
2. Login with credentials
3. Open Members page
4. Apply filter by Name=zara
5. Validate that exactly 2 results are display in the grid

ARCHITECTURE & DESIGN DECISIONS
Page Object Model (POM)
*Each page has its own class containing
- locator
- page actions
- assertions related to that page
*Test files contain only test logic, no selectors.

BasePage 
BasePage provides reuseble helpers such as:
- locator (byName, byPlaceholder,byAriaLabel, byName, byTextButton, byClassButton)
- safe input hadling (wait + fill)
This keeps page objects clean and consistent.

AUTHENTICATION STRATEGY
The login flow is protected by Google reCAPTCHA Enterprise, which prevents
full altomation of the login process. For that reason, login is not fully authomated.
reCAPTCHA Enterprise requires real user interaction. Automated clicks are blocked.
Attempting to bypass CAPTCHA in unstable and not a best practice.
Solution:
- Login is performed manually once
- Authentication session is stored in auth.json
- All test reused this session state

HOW TO RUN TEST
- Install dependancies
    npm install
    npm init playwright@latest
    npx playwright install
    npm install dotenv
- Configure environment variables -  create .env file
    BASE_URL=https://staging.officernd.com
    USER_EMAIL=automated@test.yordanka
    USER_PASSWORD=P@ssw0rd
- First run manually
   - npx playwright test
   - Browser will open
   - Manually click on Continue button
   - Session will be saved in auth.json
- Run test normally
    - npx playwright test tests/members-filter.spec.ts --headed
    No CAPTCHA will appear as long as auth.json is valid

TECHNOLOGIES USED
- Playwright
- TypeScript
- dotenv
- Google reCAPTCHA-aware auth. strategy



