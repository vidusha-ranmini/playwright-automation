# Playwright Automation

A Playwright test automation project for validating the [Sauce Demo](https://www.saucedemo.com/) web application using TypeScript.

The project follows the Page Object Model and includes tests for login, product details, sorting, cart operations, and checkout.

## Test Coverage

- Login page visibility
- Successful, locked-out, problem-user, and invalid login scenarios
- Product names and prices
- Price sorting from low to high
- Adding and removing products
- Cart details and continue-shopping behavior
- Checkout information, overview, and order confirmation

## Tech Stack

- [Playwright](https://playwright.dev/) with `@playwright/test`
- TypeScript
- npm
- GitHub Actions

## Project Structure

```text
playwright-automation/
|-- .github/workflows/    
|-- pages/                
|-- test-data/            
|-- tests/                
|-- playwright.config.ts  
|-- package.json          
|-- package-lock.json     
```

## Prerequisites

- Node.js 20 or later
- npm
- Git

## Setup

1. Clone the repository:

```bash
git clone https://github.com/vidusha-ranmini/playwright-automation.git
cd playwright-automation
```

2. Install dependencies:

```bash
npm ci
```

3. Install the Chromium browser:

```bash
npx playwright install chromium
```

For a Linux CI environment, install browser system dependencies as well:

```bash
npx playwright install --with-deps chromium
```

## Running Tests

Run the complete test suite:

```bash
npm test
```

Run tests with a visible browser:

```bash
npm run test:headed
```

Open Playwright Test UI:

```bash
npm run test:ui
```

Run only the cart test file:

```bash
npm run test:cart
```

Run a specific test file:

```bash
npx playwright test tests/login-data.spec.ts
```

Run tests by name:

```bash
npx playwright test -g "successful login"
```

## Configuration

The default target URL is `https://www.saucedemo.com/`. Override it with the `BASE_URL` environment variable:

### Windows PowerShell

```powershell
$env:BASE_URL="https://www.saucedemo.com/"
npm test
```

### macOS or Linux

```bash
BASE_URL="https://www.saucedemo.com/" npm test
```

The Playwright configuration:

- Uses the `tests/` directory
- Runs tests in parallel
- Uses Chromium in Desktop Chrome mode
- Retries failed tests twice in CI
- Uses one worker in CI
- Records a trace on the first retry
- Generates an HTML report

## Test Reports

After a run, open the HTML report:

```bash
npm run report
```

The report is written to `playwright-report/`. Trace files for retry failures are stored by Playwright in `test-results/`.

In GitHub Actions, the workflow uploads `playwright-report/` as an artifact named `playwright-report`.

## CI

The GitHub Actions workflow [.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs on pushes and pull requests targeting `main` or `master`.

CI performs the following steps:

1. Checks out the repository
2. Sets up Node.js
3. Runs `npm ci`
4. Installs Playwright browser dependencies
5. Runs the test suite
6. Uploads the HTML report

## Test Data

Reusable users are defined in [test-data/users.ts](test-data/users.ts):

- `standard_user`
- `locked_out_user`
- `problem_user`

Reusable product names and prices are defined in [test-data/products.ts](test-data/products.ts).