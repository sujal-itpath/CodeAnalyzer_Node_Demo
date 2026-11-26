const { CleanOrderService } = require('../src/services/cleanOrderService');

describe('CleanOrderService (Scenario 1: Clean Baseline)', () => {
  let service;

  beforeEach(() => {
    service = new CleanOrderService(0.10);
  });

  test('should validate valid order successfully', () => {
    const validOrder = {
      customerId: 'CUST-001',
      items: [{ price: 10, quantity: 2 }]
    };
    expect(service.validateOrder(validOrder)).toBe(true);
  });

  test('should throw error for missing items', () => {
    expect(() => {
      service.validateOrder({ customerId: 'CUST-001', items: [] });
    }).toThrow('Order must contain at least one item.');
  });

  test('should calculate subtotal, tax, and total accurately', () => {
    const order = {
      customerId: 'CUST-001',
      items: [
        { price: 50, quantity: 2 },
        { price: 20, quantity: 1 }
      ]
    };
    const result = service.processOrder(order);
    expect(result.subtotal).toBe(120);
    expect(result.tax).toBe(12.0);
    expect(result.total).toBe(132.0);
    expect(result.status).toBe('PROCESSED');
  });
});
