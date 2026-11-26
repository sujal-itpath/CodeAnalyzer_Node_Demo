const { calculate_order_shipping_tax } = require('../src/scenarios/namingInconsistency');

describe('Scenario 8: Naming Inconsistency Scenario', () => {
  test('calculates shipping tax correctly despite inconsistent naming', () => {
    const result = calculate_order_shipping_tax(100, 'US_NY', true);
    expect(result.final_tax_amount).toBeGreaterThan(0);
    expect(result.CustomerRegion).toBe('US_NY');
  });
});
