# Automated Testing – To-Do List Website

This project contains automated UI test scripts for the **To-Do List** website  
https://abhigyank.github.io/To-Do-List/

The purpose of this project is how to design and implement automated test cases using **Playwright**, including environment setup and test execution.

---

## Tool Used

- **Playwright** (Preferred tool)
- Language: **TypeScript**
- Runtime: **Node.js**

---

## Test Scope

The following features are covered by automated tests:

- Add new To-Do item
- Mark To-Do item as completed
- Delete To-Do item (both incomplete and completed)

---

## Test Case Design (Automation)

1. **Add To-Do Item**
   - User enters a task name
   - User clicks the Add (+) button
   - System displays the new task in the To-Do list

2. **Complete To-Do Item**
   - User clicks the list of a To-Do item
   - System moves the item to the Completed tab

3. **Delete To-Do Item**
   - User clicks the Delete button
   - System removes the item from the list

---

## Project Structure

```text
playwright-todo-challenge
├── tests
│   ├── config.ts
│   ├── todo.add.spec.ts
│   ├── todo.complete.spec.ts
│   └── todo.delete.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

---

## Environment Setup

### Prerequisites
- Node.js (v18 or later)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/VarittornS/playwright-todo-challenge.git
cd playwright-todo-challenge 
```

### Install Dependencies

```bash
npm install
npx playwright install
```

### Run Tests with Browser UI
```bash
npx playwright test --headed
```

### Test Results & Report
```bash
npx playwright show-report
```
