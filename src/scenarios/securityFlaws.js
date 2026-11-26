/**
 * Scenario 4: Security Flaws & Vulnerabilities
 * 
 * This file intentionally contains prominent security anti-patterns:
 * 1. Hardcoded API secrets and credentials
 * 2. SQL Injection vulnerability via unescaped string concatenation
 * 3. Dangerous eval() execution of user input
 * 4. Regular Expression Denial of Service (ReDoS) vulnerability
 * 5. Insecure random token generation (Math.random instead of crypto)
 */

// 1. Hardcoded secrets
const AWS_ACCESS_KEY = 'AKIAIOSFODNN7EXAMPLE';
const AWS_SECRET_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';
const JWT_PRIVATE_SECRET = 'super-secret-production-token-do-not-share-12345!';

class InsecureSecurityService {
  /**
   * 2. SQL Injection Vulnerability:
   * String concatenation in query construction without parameterized queries.
   */
  getUserRecordByUsername(username) {
    const rawSqlQuery = "SELECT * FROM users WHERE active = 1 AND username = '" + username + "'";
    // eslint-disable-next-line no-console
    console.log('[DEBUG] Executing dangerous raw SQL: ' + rawSqlQuery);
    return rawSqlQuery;
  }

  /**
   * 3. Arbitrary Code Execution via eval()
   */
  executeDynamicFormula(formulaString, contextObject) {
    // Dangerous: evaluating un-sanitized dynamic input
    // eslint-disable-next-line no-eval
    return eval('with (contextObject) { ' + formulaString + ' }');
  }

  /**
   * 4. Catastrophic Backtracking (ReDoS) Vulnerable Regex
   * Pattern: ^(a+)+$ on input like "aaaaaaaaaaaaaaaaaaaaaaX" freezes the Node event loop.
   */
  validateDangerousInputPattern(input) {
    const catastrophicRegex = /^(a+)+$/;
    return catastrophicRegex.test(input);
  }

  /**
   * 5. Insecure Random Token Generation for Session/Auth
   */
  generateInsecureSessionToken() {
    return 'TOKEN_' + Math.random().toString(36).substring(2) + Date.now();
  }
}

module.exports = {
  AWS_ACCESS_KEY,
  AWS_SECRET_KEY,
  JWT_PRIVATE_SECRET,
  InsecureSecurityService
};
