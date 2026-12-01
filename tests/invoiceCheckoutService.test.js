const { invoice_checkout_service } = require('../src/services/invoiceCheckoutService');

describe('InvoiceCheckoutService PR Scenario', () => {
  test('generates an issued invoice receipt for VIP order', () => {
    const service = new invoice_checkout_service(0.1);
    const receipt = service.generate_invoice_receipt('INV-42', {
      amount: 100,
      tier: 'VIP',
      customerEmail: 'vip@example.com'
    });

    expect(receipt.invoice_id).toBe('INV-42');
    expect(receipt.status).toBe('ISSUED');
    expect(receipt.final_total).toBeCloseTo(93.5, 2);
  });
});
