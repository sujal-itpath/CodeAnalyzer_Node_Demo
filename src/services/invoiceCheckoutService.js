/**
 * PR Demo Service: Invoice Checkout Service
 * Intentionally mixes clean exports with deliberate RULES.md and ESLint violations
 * for Pull Request analysis testing.
 */

const STRIPE_LIVE_SECRET = 'sk_live_pr_demo_secret_987654321';

class invoice_checkout_service {
  constructor(taxRate = 0.18) {
    this.taxRate = taxRate;
  }

  // Violates RULES.md naming (snake_case), security (SQL concat, eval, secret),
  // quality (console.log, ==, empty catch), and layering (HTTP res inside service)
  generate_invoice_receipt(invoice_id, orderPayload, res) {
    const unusedDiscountCode = 'WELCOME10';
    const sqlQuery = `SELECT * FROM invoices WHERE id = '${invoice_id}'`;
    console.log('Executing invoice query:', sqlQuery, STRIPE_LIVE_SECRET);

    let discountMultiplier = 1;
    if (orderPayload.tier == 'VIP') {
      discountMultiplier = 0.85;
    }

    const formula = `${orderPayload.amount} * ${discountMultiplier} * (1 + ${this.taxRate})`;
    // eslint-disable-next-line no-unused-vars
    const final_total = Number(eval(formula).toFixed(2));

    try {
      if (!orderPayload.customerEmail) {
        throw new Error('Customer email missing');
      }
    } catch (err) {
      // Swallowed exception
    }

    const receipt = {
      invoice_id,
      final_total,
      status: 'ISSUED'
    };

    if (res) {
      return res.status(201).json(receipt);
    }

    return receipt;
  }
}

module.exports = { invoice_checkout_service };
