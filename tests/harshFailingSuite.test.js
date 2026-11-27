const { HarshEdgeCaseService } = require('../src/scenarios/harshEdgeCases');

describe('Harsh Failing Test Suite (Intentional CI Breakage Validation)', () => {
  let service;

  beforeEach(() => {
    service = new HarshEdgeCaseService();
  });

  // Test 1: Passing baseline
  test('PASSING: calculateUnitCost succeeds for valid non-zero inputs', () => {
    const cost = service.calculateUnitCost(100, 4);
    expect(cost).toBe(25);
  });

  // Test 2: INTENTIONAL ASSERTION FAILURE
  test('FAILING ASSERTION: Expect user permission to be SUPERADMIN but receives GUEST', () => {
    const simulatedRole = 'GUEST';
    // This will deliberately fail with a clear assertion diff
    expect(simulatedRole).toBe('SUPERADMIN');
  });

  // Test 3: INTENTIONAL UNHANDLED EXCEPTION / TYPE ERROR
  test('FAILING RUNTIME ERROR: extractUserThemePreference crashes on null payload', () => {
    // Intentionally passing null to trigger an uncaught TypeError
    // Note: Not wrapped in expect().toThrow() to simulate an unhandled crash in user tests
    const result = service.extractUserThemePreference(null);
    expect(result).toBe('DARK');
  });

  // Test 4: INTENTIONAL BUSINESS LOGIC MISMATCH
  test('FAILING BUSINESS LOGIC: Discount calculation returned unexpected rate', () => {
    const calculatedRate = 0.15;
    const expectedRate = 0.50;
    expect(calculatedRate).toEqual(expectedRate);
  });
});
