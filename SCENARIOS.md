# Demo Project: CodeAnalyzer Scenario Catalog

This project is built explicitly to benchmark, stress-test, and demo the capabilities of **CodeAnalyzerTool**.

---

## 📋 Scenario Matrix

| # | Scenario Name | Primary Target File | Lines / Markers | What CodeAnalyzer Should Flag |
|---|---|---|---|---|
| **1** | **Clean Baseline Code** | `src/services/cleanOrderService.js` | Full file (~70 lines) | • High rating / 100% clean<br>• Cyclomatic complexity < 5<br>• 0 lint warnings, well documented |
| **2** | **Code Duplication** | `src/services/paymentProcessorA.js`<br>`src/services/paymentProcessorB.js` | Lines 18–38 in both files | • Flags exact duplicate block of 15+ lines<br>• Token-normalized matching (catches code even with renamed variables) |
| **3** | **Extreme Cyclomatic Complexity** | `src/scenarios/complexityScenario.js` | `calculateShippingAndLogisticsRate`<br>Lines 15–110 | • Cyclomatic Complexity > 25<br>• Deep nesting badge (Red/Orange)<br>• Recommends Strategy Pattern / lookup map |
| **4** | **Security Flaws & Vulnerabilities** | `src/scenarios/securityFlaws.js` | Lines 11–13, 21, 31, 40, 48 | • Hardcoded secrets (`AWS_ACCESS_KEY`, `JWT_PRIVATE_SECRET`)<br>• SQL Injection risk via string concatenation<br>• Insecure `eval()` usage<br>• Catastrophic backtracking ReDoS regex (`/^(a+)+$/`)<br>• Insecure `Math.random()` session token |
| **5** | **Anti-Patterns & Quality Warnings** | `src/scenarios/antiPatterns.js` | Lines 14, 18, 20, 29, 34 | • Swallowed exception in empty `catch` block<br>• Loose equality `==` type coercion<br>• `console.log` in production logic<br>• Unused variables<br>• Floating unhandled promise |
| **6** | **Monolithic "God Object" Service** | `src/services/orderManagementGodService.js` | Full file (360+ lines) | • Low maintainability rating<br>• SRP violation (14 distinct responsibilities: auth, fraud, inventory, pricing, payment, DB, email, SMS, PDF, shipping, audit, analytics)<br>• Suggests architectural decomposition into micro-services |
| **7** | **Test & Lint Execution Pipeline** | `tests/` directory<br>`lint-results.json`<br>`test-results.json` | Jest & ESLint outputs | • Structured test runner parser validation<br>• ESLint JSON report parsed into tool diagnostics |

---

## 🚀 How to Run Analysis on this Project

### Option A: Via CodeAnalyzer.Cli
```bash
# From d:\Sujal_Workspace\CodeAnalyzerTool
dotnet run --project CodeAnalyzer.Cli -- "D:\Sujal_Workspace\Demo CodeAnalyzer"
```

### Option B: Local Verification Scripts
```bash
# In D:\Sujal_Workspace\Demo CodeAnalyzer
npm run lint
npm test
```
