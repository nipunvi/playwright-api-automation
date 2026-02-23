# Playwright API Auotomation

A professional API Automation Testing framework built with Playwright and TypeScript. This project demonstrates a full CRUD (Create, Read, Update, Delete) lifecycle for RESTful objects, focusing on modular architecture, type security, and clean test reporting.

## Project Overview

This framework automates the end to end flow of managing digital objects via a REST API. It is designed with a Layered Architecture to separate concerns:

**Test Layer**: Purely descriptive test steps and assertions.

**Service Layer**: Reusable API logic and request handling.

**Data Layer**: Externalized JSON for easy test maintenance.

**Model Layer**: TypeScript Interfaces for strict type security on requests and responses.

## Project Structure
```text
PlaywrightAPIAuotomation/
├── APIService/              # API Action Methods (The "Client" Layer)
│   └── apiService.ts        
├── Models/                  # TypeScript Interfaces (Type Security)
│   └── objectInterfaces.ts  
├── TestData/                # Test Data management
│   └── testData.json        
├── tests/                   # Test Suite
│   └── objectLifecycle.spec.ts 
├── .gitignore               # Excludes node_modules, reports
├── playwright.config.ts     # Global Configuration (Base URL)
├── package.json             # Scripts and Dependencies
└── README.md                # Project Documentation
```
## Setup & Execution
1. Installation
Clone the repository and install the dependencies:
```text
npm install
npx playwright install
```
2. Running Tests
Run the full CRUD lifecycle suite in headless mode:
```text
npx playwright test
```
3. Debugging with UI Mode
To see the step by step execution and inspect API request/response payloads:
```text
npx playwright test --ui
```
4. Viewing HTML Reports
After test execution, view the detailed graphical report:
```text
npx playwright show-report
```
## Technical Implementation Highlights

**Type Security**: Leveraged TypeScript Interfaces and Inheritance to ensure that every request and response follows the expected schema, preventing runtime errors.

**E2E Workflow**: The tests are written as a single continuous flow using test.step. This ensures that data created during steps is correctly retrieved, updated, and finally cleaned up (deleted).

**Centralized Config**: The Base URL is managed within playwright.config.ts
