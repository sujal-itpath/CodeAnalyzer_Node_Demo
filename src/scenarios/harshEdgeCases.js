/**
 * Harsh Edge Cases Scenario:
 * - Potential Null Pointer Exception / Unsafe dereferencing
 * - Division by Zero risk
 * - Uncaught promise rejection simulation
 * - Recursive stack overflow risk
 */

class HarshEdgeCaseService {
  /**
   * Dangerous deep property access without optional chaining or null checks.
   */
  extractUserThemePreference(rawPayload) {
    // Risky: If rawPayload or user or preferences is null/undefined, this throws TypeError
    return rawPayload.user.preferences.theme.mode.toUpperCase();
  }

  /**
   * Potential division by zero without guard.
   */
  calculateUnitCost(totalCost, itemCount) {
    if (itemCount === 0) {
      throw new Error('DivisionByZero: itemCount cannot be 0');
    }
    return totalCost / itemCount;
  }

  /**
   * Unsafe recursive function lacking base-case termination guard for negative numbers.
   */
  computeFactorialUnsafe(n) {
    if (n === 0) return 1;
    // Bug: Negative input causes infinite recursion / stack overflow
    return n * this.computeFactorialUnsafe(n - 1);
  }

  /**
   * Insecure direct object reference (IDOR) & unvalidated input parsing
   */
  parseDangerousJson(inputString) {
    // Unchecked JSON parsing
    return JSON.parse(inputString);
  }
}

module.exports = { HarshEdgeCaseService };
