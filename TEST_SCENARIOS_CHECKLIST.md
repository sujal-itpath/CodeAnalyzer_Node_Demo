# 🎯 Complete CodeAnalyzer Testing & Demo Master Checklist

This checklist contains all the critical scenarios you should test on **CodeAnalyzerTool** before the senior demo next week. Each scenario specifies **what to test**, **why it matters**, **which file/setting to use**, and **what the expected outcome in the report should be**.

---

## 📑 Table of Contents
1. [Core Pipeline & Configuration Scenarios](#1-core-pipeline--configuration-scenarios)
2. [Code Architecture & Monolith Scenarios](#2-code-architecture--monolith-scenarios)
3. [Cyclomatic Complexity & Cognitive Load](#3-cyclomatic-complexity--cognitive-load)
4. [Code Duplication Detection](#4-code-duplication-detection)
5. [Naming Conventions & Letter Casing](#5-naming-conventions--letter-casing)
6. [Security & Vulnerability Scenarios](#6-security--vulnerability-scenarios)
7. [Code Quality Anti-Patterns & Code Smells](#7-code-quality-anti-patterns--code-smells)
8. [Automated Test & Linter Stage Scenarios](#8-automated-test--linter-stage-scenarios)
9. [AI Agent Heuristics & Local LLM Integration](#9-ai-agent-heuristics--local-llm-integration)
10. [Dashboard, Search & Git Scope Scenarios](#10-dashboard-search--git-scope-scenarios)

---

## 1. Core Pipeline & Configuration Scenarios

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **1.1** | **Manifest-Driven Execution** | Run analyzer with custom YAML config | `codeanalyzer.yml` | Tool detects `codeanalyzer.yml`, uses specified commands & timeouts | Shows tool is production-ready and configurable per repo |
| **1.2** | **Zero-Config Fallback** | Temporarily rename `codeanalyzer.yml` to `.bak` and run | `package.json` | Tool emits info diagnostic "YAML not found, falling back to package.json" and runs standard scripts | Shows graceful degradation |
| **1.3** | **Test File Exclusion** | Toggle `exclude.tests: true` in manifest | `codeanalyzer.yml` | Test folders (`tests/`, `*.test.js`) are excluded from duplication and production metrics | Shows intelligence in ignoring test noise |
| **1.4** | **Custom Directory Exclusions** | Add `patterns: ["**/migrations/**", "**/temp/**"]` | `codeanalyzer.yml` | Scanned file count drops, excluded patterns skipped | Demonstrates enterprise directory filtering |
| **1.5** | **Failing Build Script** | Break the build script (`"build": "exit 1"`) | `package.json` | Tool logs build stage failure cleanly without crashing the CLI | Demonstrates resilience & error handling |

---

## 2. Code Architecture & Monolith Scenarios

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **2.1** | **Clean Baseline (Gold Standard)** | Analyze isolated clean module | `src/services/cleanOrderService.js` | Quality Grade: **A (99–100%)**, 0 errors, low complexity (< 5) | Proves the tool doesn't cry wolf on good code |
| **2.2** | **The Monolithic "God Object"** | Analyze bloated multi-responsibility service | `src/services/orderManagementGodService.js` | Quality Grade drops to **B or C**, multiple high-complexity method badges | Highlights architectural anti-patterns |
| **2.3** | **Large File Size (High LOC)** | File exceeding 350+ lines of code | `orderManagementGodService.js` | Metrics stage highlights top files by lines of code | Proves size awareness |

---

## 3. Cyclomatic Complexity & Cognitive Load

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **3.1** | **Extreme Cyclomatic Complexity (> 25)** | Deeply nested conditions (depth 6+, switch + loops) | `src/scenarios/complexityScenario.js` (`calculateShippingAndLogisticsRate`) | Flagged with red badge: **`<span class="badge badge-danger">Code Complexity: 27</span>`** | Visual impact during senior presentation |
| **3.2** | **Moderate Complexity (10–20)** | Methods with 4–6 branches | `orderManagementGodService.js` (`verifyUserPermissions`, `calculateFraudRiskScore`) | Flagged with orange/red badge: **Complexity 15–20** | Demonstrates tier-based complexity awareness |
| **3.3** | **Low / Ideal Complexity (< 5)** | Pure single-branch helper functions | `cleanOrderService.js` (`calculateTax`, `calculateSubtotal`) | Green badge: **Complexity 1–3** | Shows contrast against bad code |

---

## 4. Code Duplication Detection

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **4.1** | **Cross-File Duplication** | Same logic in two distinct services | `paymentProcessorA.js` & `paymentProcessorB.js` | Highlights **35 duplicated lines** in the Duplication panel | Strong proof of cross-module scanning |
| **4.2** | **Token-Normalized Matching** | Rename variables in one copy (`orderAmount` vs `totalCharge`) | `paymentProcessorA.js` vs `paymentProcessorB.js` | Still flags duplication despite variable renames | Proves it's AST/token-based, not dumb string compare |
| **4.3** | **Duplication Window Threshold** | Change `duplication.minLines: 10` in `codeanalyzer.yml` | `codeanalyzer.yml` | Small 3-line boilerplate ignored, large 35-line block still flagged | Shows customizable sensitivity |
| **4.4** | **Side-by-Side Diff View** | Click duplication item in HTML | HTML Report (`#duplication-findings`) | Renders split grid with line numbers comparing File A vs File B | Highly interactive UI feature seniors love |

---

## 5. Naming Conventions & Letter Casing

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **5.1** | **Function Casing Violation** | `snake_case` function name | `src/scenarios/namingInconsistency.js` (`calculate_order_shipping_tax`) | ESLint flags `not in camel case`; AI generates suggestion: *"Rename to calculateOrderShippingTax"* | Demonstrates automated style enforcement |
| **5.2** | **Parameter Casing Mismatch** | `snake_case` & `PascalCase` parameters | `namingInconsistency.js` (`order_subtotal`, `Is_Express_Delivery`) | Linter & AI pinpoint lines and recommend camelCase | Clean parameter consistency |
| **5.3** | **Variable Name Inconsistency** | Mixed casing variable | `namingInconsistency.js` (`calculated_TAX_amount`) | Linter captures warning, AI recommends `calculatedTaxAmount` | Catches sloppy coding habits |
| **5.4** | **User-Defined Casing Choice** | Edit `.eslintrc.json` or `codeanalyzer.yml` casing rules | `.eslintrc.json` / `codeanalyzer.yml` | Analyzer honors the user's custom naming rules | Answers your senior's requirement directly! |

---

## 6. Security & Vulnerability Scenarios

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **6.1** | **Hardcoded API Secrets** | Expose AWS/JWT keys in plain text | `src/scenarios/securityFlaws.js` (L11-13) | AI / Linter flags sensitive credentials exposed in source | Critical enterprise security check |
| **6.2** | **SQL Injection Risk** | String concatenation in query | `securityFlaws.js` (`getUserRecordByUsername`) | Flags unescaped user input inside SQL template | OWASP Top 10 vulnerability demonstration |
| **6.3** | **Arbitrary Code Execution** | Use of `eval()` on input string | `securityFlaws.js` (`executeDynamicFormula`) | Flagged with high-severity warning / error | Crucial for Node.js runtime protection |
| **6.4** | **ReDoS (Regular Expression DoS)** | Nested quantifier regex `/^(a+)+$/` | `securityFlaws.js` (`validateDangerousInputPattern`) | AI flags catastrophic backtracking vulnerability | Advanced quality check |
| **6.5** | **Insecure Random Generator** | Use `Math.random()` for auth tokens | `securityFlaws.js` (`generateInsecureSessionToken`) | AI flags non-cryptographic pseudo-random number generator | Demonstrates defense-in-depth |

---

## 7. Code Quality Anti-Patterns & Code Smells

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **7.1** | **Swallowed Exceptions (Empty Catch)** | Empty `catch (err) {}` block | `src/scenarios/antiPatterns.js` (L29) | Linter / AI flags swallowed error and silent failure | Prevents production debugging nightmares |
| **7.2** | **Dead Code & Unused Variables** | Declare variables/params never read | `antiPatterns.js` (`unusedParam`, `internalAuditCode`) | Linter flags unused identifier; AI suggests removing | Reduces code bloat |
| **7.3** | **Loose Equality Traps** | Using `==` instead of `===` | `antiPatterns.js` (`rating == '5'`) | Linter flags type coercion risk | Catches subtle JavaScript bugs |
| **7.4** | **Console Pollution in Production** | Raw `console.log()` in business service | `antiPatterns.js` (L20) | Flagged with rule `no-console`; AI suggests structured logger | Enforces production logging standards |
| **7.5** | **Floating Unhandled Promises** | Call async function without `await` or `.catch()` | `antiPatterns.js` (L34) | Flagged as unhandled async rejection risk | Prevents silent Node process crashes |

---

## 8. Automated Test & Linter Stage Scenarios

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **8.1** | **All Tests Passing** | Run standard test suite | `tests/*.test.js` | Test stage outputs: **`9 tests — 9 pass, 0 fail`** | Shows test runner integration |
| **8.2** | **Intentional Failing Test** | Add `expect(true).toBe(false)` in a test file | Create `tests/failingDemo.test.js` | Test stage reports failure, captures failure message and stack trace in report | Proves the tool accurately catches broken CI |
| **8.3** | **Skipped / Pending Tests** | Add `test.skip(...)` | `tests/*.test.js` | Report distinguishes passed vs skipped tests | Shows test metrics fidelity |

---

## 9. AI Agent Heuristics & Local LLM Integration

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **9.1** | **Local LLM Execution (LM Studio / Qwen)** | Point `appsettings.json` to `http://192.168.1.240:1234/v1` | `CodeAnalyzer.Cli/appsettings.json` | Executes AI stage via local model without spending API credits | Privacy & cost-saving win for enterprise |
| **9.2** | **Actionable AI Suggestions** | Review suggestions generated for Node | HTML Report (`#llm-suggestions`) | Generates exact file, line number, and replacement recommendation | Proves the AI is grounded in real code |
| **9.3** | **Offline / Fallback Resilience** | Stop LM Studio server and run analysis | LM Studio / network | Tool logs warning: *"AI provider unavailable, continuing deterministic report"* without crashing | Proves system never crashes if AI is offline |

---

## 10. Dashboard, Search & Git Scope Scenarios

| # | Scenario | Test Action | Target File / Config | Expected Tool Behavior | Demo Value |
|---|---|---|---|---|---|
| **10.1** | **Standalone HTML Report** | Open generated report in browser | `Output/*.html` | Clean UI renders with 0 external network dependencies | Great presentation format |
| **10.2** | **File Tree Navigation** | Click files, classes, methods in sidebar | HTML Sidebar | Code panel immediately jumps and highlights selected method | Seamless demo navigation |
| **10.3** | **In-File Code Search** | Type method/variable in search box | HTML File Header Search | Highlights occurrences with `↑` / `↓` navigation counter | Shows usability for large codebases |
| **10.4** | **Git Branch Analysis** | Run CLI with `-b master` or `-b feature/...` | CLI parameter `-b` | Automatically detects branch and checks it out for analysis | Proves CI/CD pull request integration |
| **10.5** | **JSON Machine-Readable Artifact** | Inspect `Output/analysis-report_*.json` | Output JSON file | Contains structured metrics, findings, and suggestions for CI/CD | Shows integration with Sonar/GitHub Actions |

---

## 🚀 Recommended Demo Flow for Your Seniors (10-Minute Walkthrough)

```mermaid
flowchart LR
    A["1. Intro & Architecture<br>(codeanalyzer.yml)"] --> B["2. Run Analysis<br>(Console Output)"]
    B --> C["3. Interactive Dashboard<br>(Health Score & Top Files)"]
    C --> D["4. Deep-Dives:<br>• Duplication Diff<br>• Complexity Badges<br>• Casing Enforcement"]
    D --> E["5. Local AI Suggestions<br>(Grounded in exact lines)"]
```

1. **Minute 1–2: Project Overview & Zero Setup**
   - Show `D:\Sujal_Workspace\Demo CodeAnalyzer\codeanalyzer.yml` and explain how developers can customize linting, tests, naming, and duplication thresholds.
2. **Minute 3–4: Run Analysis Live**
   - Run: `dotnet run --project d:\Sujal_Workspace\CodeAnalyzerTool\CodeAnalyzer.Cli -- "D:\Sujal_Workspace\Demo CodeAnalyzer" -b master`
   - Point out the terminal logs showing each stage (`Node detection` $\rightarrow$ `npm install` $\rightarrow$ `build` $\rightarrow$ `lint` $\rightarrow$ `test` $\rightarrow$ `AI suggestion` $\rightarrow$ `HTML report`).
3. **Minute 5–6: Walk Through the HTML Dashboard**
   - Open the generated `.html` file.
   - Show the **Health Score** degradation (Grade A on clean code vs Grade B on the God service).
   - Show the **Visual Code Tree** with complexity badges (`calculateShippingAndLogisticsRate` = Complexity 27).
4. **Minute 7–8: The Duplication Engine**
   - Open **Code Duplication Findings**.
   - Show the side-by-side diff view between `paymentProcessorA.js` and `paymentProcessorB.js` (35 duplicate lines caught).
5. **Minute 9–10: Local AI Integration & Naming Rules**
   - Show how the tool caught the `snake_case` violations (`calculate_order_shipping_tax`).
   - Show the **LLM Improvement Suggestions** panel where your local LM Studio model suggested the exact camelCase replacements!
