# Project Engineering & Architecture Rules (`Node_Demo`)

All JavaScript/Node.js code in `src/` **MUST** strictly follow these production engineering standards.

---

## 1. Architecture & Layering Rules

1. **Entry & Routing (`src/index.js`, `src/routes/`)**:
   - Route handlers must stay thin and delegate business logic to dedicated service modules in `src/services/`.
   - Entrypoint (`src/index.js`) must not couple directly to monolithic "God" services or unlayered scenario modules.
2. **Services (`src/services/`)**:
   - Services must follow Single Responsibility Principle (SRP): one cohesive domain responsibility per service (never combine auth, fraud, inventory, pricing, payment, DB, email, SMS, PDF, shipping, audit, and analytics in one God service).
   - Services must not duplicate business workflows across separate files (`paymentProcessorA.js` vs `paymentProcessorB.js`); extract shared helpers instead.
3. **File Organization**:
   - Keep test suites strictly under `tests/` (`*.test.js`); production code lives under `src/`.

---

## 2. Naming & Casing Conventions (Aligned with `codeanalyzer.yml`)

1. **Functions, Variables, Parameters & Object Keys**:
   - Functions, local variables, and parameters **must** use `camelCase` (no `snake_case`, no mixed `PascalCase`/`snake_case`).
2. **Classes & Constants**:
   - Classes **must** use `PascalCase`.
   - Module-level constants **must** use `UPPER_SNAKE_CASE`.

---

## 3. Production Quality, Reliability & Security

1. **Security**:
   - Never hardcode secrets, API keys, AWS keys, or JWT private secrets in source files (use environment variables).
   - Never construct SQL queries via string concatenation or template interpolation with untrusted input.
   - Never use `eval()` or unsafe dynamic code execution.
   - Never use `Math.random()` for security/session tokens (use `crypto.randomBytes`).
   - Avoid catastrophic backtracking / ReDoS regular expressions.
2. **Error Handling & Async**:
   - Never leave empty `catch` blocks or silently swallow exceptions.
   - Never leave floating unhandled promises (always `await` or attach `.catch(...)`).
3. **Code Quality & Maintainability**:
   - Always use strict equality (`===` / `!==`), never loose equality (`==` / `!=`).
   - Never leave `console.log` calls in production `src/` modules (use a structured logger).
   - Remove unused variables and keep cyclomatic complexity <= 10 and nesting depth <= 3 (prefer strategy/lookup maps over deeply nested conditionals).
