# 🧪 OrangeHRM Playwright Automation Framework

A robust end-to-end test automation framework for the OrangeHRM application built using Playwright.  
This project demonstrates a scalable, maintainable, and hybrid UI + API testing approach following modern SDET practices.

---

## 🚀 Tech Stack

- Playwright (JavaScript)
- Node.js
- Page Object Model (POM)
- API Testing (Playwright request context)
- Custom Fixtures
- GitHub Actions (CI-ready)

---

## 📌 Key Features

✅ End-to-End UI Automation  
✅ Hybrid UI + API Testing (faster setup & teardown)  
✅ Reusable Page Objects & Fixtures  
✅ Dynamic Test Data Generation  
✅ Clean and Scalable Framework Design  
✅ Multi-project support (Desktop & Mobile)  
✅ Tag-based execution (`@mobile`, etc.)  
✅ CI/CD ready  

---

## 🧱 Framework Architecture


📁 Fixtures/
📁 Helpers/
📁 Tests/
📁 PageObjects/
📄 playwright.config.js


### 🔹 Highlights

- **Fixtures** → Centralized test setup (Page Manager)
- **Helpers** → API utilities, data generators
- **Page Objects** → Encapsulated UI interactions
- **Tests** → Clean, readable, business-level flows

---

## 🧪 Test Coverage

The framework automates key workflows of OrangeHRM:

- 🔐 Login (valid & invalid scenarios)
- 🧭 Navigation across modules
- 👤 Employee Management (Create, Search, Delete)
- 👥 User Management (Admin module)
- 🏖️ Leave Application
- ⏱️ Timesheet Management
- 🚪 Logout Flow

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the repository

git clone https://github.com/kshadab595-ui/orangehrm-playwright-framework.git

cd orangehrm-playwright-framework


### 2️⃣ Install dependencies

npm install


### 3️⃣ Install Playwright browsers

npx playwright install


---

## ▶️ Running Tests

### Run all tests

npx playwright test


### Run only Desktop project

npx playwright test --project=desktop


### Run only Mobile tests

npx playwright test --grep @mobile


### Run specific file

npx playwright test tests/OrangeHRM.spec.js


---

## 📊 Test Reports

After execution:

npx playwright show-report


---

## 🔥 API + UI Hybrid Testing

This framework uses Playwright’s APIRequestContext to:

- Create test data via API
- Reduce UI dependency
- Improve test speed and reliability

Example:

createEmployee(page, request, firstName, lastName, employeeId);


---

## 🧠 Key Learnings

- Handling session-based authentication in hybrid tests
- Ensuring test independence (no shared state issues)
- Dynamic test data to avoid duplication conflicts
- Structuring scalable automation frameworks

---

## 🚀 Future Enhancements

- Add GitHub Actions CI pipeline
- Integrate Allure/HTML advanced reporting
- Implement test data factories
- Add API authentication layer (token-based)
- Parallel execution optimization

---

## 🤝 Contribution

Feel free to fork and improve the framework. Suggestions and improvements are welcome!

---

## 📌 Author

**Shadab Khan**  
Aspiring SDET | Playwright | Automation Enthusiast  

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and feel free to connect!
