/**
 * Scenario 2 (Part A): Code Duplication Target
 * 
 * Notice lines 18-32: Identical loyalty tier discount algorithm that also
 * appears in paymentProcessorB.js. The CodeAnalyzer duplication detector
 * will identify this duplicated block.
 */

class PaymentProcessorA {
  constructor(gatewayName = 'StripeGateway') {
    this.gatewayName = gatewayName;
  }

  calculateLoyaltyDiscount(customerTier, orderAmount, consecutiveYears) {
    // --- DUPLICATION BLOCK START ---
    let tierMultiplier = 1.0;
    if (customerTier === 'PLATINUM') {
      tierMultiplier = 0.80;
    } else if (customerTier === 'GOLD') {
      tierMultiplier = 0.88;
    } else if (customerTier === 'SILVER') {
      tierMultiplier = 0.94;
    } else {
      tierMultiplier = 1.0;
    }

    let tenureBonus = 0;
    if (consecutiveYears >= 5) {
      tenureBonus = 0.05;
    } else if (consecutiveYears >= 2) {
      tenureBonus = 0.02;
    }

    const finalRate = Math.max(0.70, tierMultiplier - tenureBonus);
    return Number((orderAmount * finalRate).toFixed(2));
    // --- DUPLICATION BLOCK END ---
  }

  processPayment(customer, amount) {
    const discountedAmount = this.calculateLoyaltyDiscount(
      customer.tier,
      amount,
      customer.yearsActive || 0
    );
    return {
      success: true,
      processor: this.gatewayName,
      originalAmount: amount,
      finalAmount: discountedAmount,
      transactionId: `TXA-${Math.floor(Math.random() * 1000000)}`
    };
  }
}

module.exports = { PaymentProcessorA };
