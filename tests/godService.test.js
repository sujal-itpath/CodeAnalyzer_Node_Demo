const { OrderManagementGodService } = require('../src/services/orderManagementGodService');

describe('OrderManagementGodService (Scenario 6: Monolithic Service Tests)', () => {
  let godService;

  beforeEach(() => {
    godService = new OrderManagementGodService();
  });

  test('should compute multi-tier pricing and discount accurately', () => {
    const items = [{ sku: 'ITEM-001', quantity: 2 }];
    const pricing = godService.computeOrderPricing(items, 'SAVE20', 'PLATINUM', 'USD');
    expect(pricing.subtotalUSD).toBeCloseTo(59.98);
    expect(pricing.targetCurrency).toBe('USD');
    expect(pricing.finalAmountUSD).toBeGreaterThan(0);
  });

  test('should detect high fraud risk on suspicious requests', () => {
    const orderRequest = {
      amount: 15000,
      shippingCountry: 'US',
      billingCountry: 'FR',
      items: new Array(25).fill({ sku: 'ITEM-001', quantity: 1 })
    };
    const risk = godService.calculateFraudRiskScore(orderRequest, '10.0.0.1', 'short');
    expect(risk.isFlagged).toBe(true);
    expect(risk.recommendation).toBe('MANUAL_REVIEW_REQUIRED');
  });

  test('should execute full order lifecycle successfully for valid inputs', async () => {
    const request = {
      user: {
        id: 'USER-123',
        email: 'user@example.com',
        roles: ['CUSTOMER']
      },
      estimatedTotal: 100,
      ip: '198.51.100.42',
      fingerprint: 'device-fingerprint-xyz-secure',
      shippingCountry: 'US',
      billingCountry: 'US',
      items: [{ sku: 'ITEM-001', quantity: 1 }],
      couponCode: 'SAVE20',
      membership: 'GOLD',
      currency: 'USD',
      shippingAddress: '123 Main St, Springfield, USA',
      payment: {
        cardNumber: '4111222233334444',
        cvv: '123'
      }
    };

    const response = await godService.executeEntireOrderLifecycle(request);
    expect(response.status).toBe('CONFIRMED');
    expect(response.orderId).toBeDefined();
    expect(response.pdfGenerated).toBe(true);
  });
});
