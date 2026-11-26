const { PaymentProcessorA } = require('../src/services/paymentProcessorA');
const { PaymentProcessorB } = require('../src/services/paymentProcessorB');
const { calculateShippingAndLogisticsRate } = require('../src/scenarios/complexityScenario');

describe('Scenario 2: Code Duplication Tests', () => {
  test('both processors calculate loyalty rates consistently', () => {
    const procA = new PaymentProcessorA();
    const procB = new PaymentProcessorB();

    const discountA = procA.calculateLoyaltyDiscount('PLATINUM', 100, 5);
    const discountB = procB.computeMemberDiscountRate('PLATINUM', 100, 5);

    expect(discountA).toBe(discountB);
  });
});

describe('Scenario 3: High Complexity Rate Calculator', () => {
  test('calculates correct rate for complex branch', () => {
    const rate = calculateShippingAndLogisticsRate(
      'NORTH_AMERICA',
      60,
      true,
      true,
      2,
      'AIR',
      true,
      1500
    );
    expect(typeof rate).toBe('number');
    expect(rate).toBeGreaterThan(0);
  });
});
