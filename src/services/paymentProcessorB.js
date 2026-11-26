/**
 * Scenario 2 (Part B): Code Duplication Counterpart
 * 
 * Notice lines 18-32: Intentionally duplicated algorithm from paymentProcessorA.js
 * with slight variable naming variations to test AST/token-normalized matching.
 */

class PaymentProcessorB {
  constructor(partnerApi = 'PayPalEnterprise') {
    this.partnerApi = partnerApi;
  }

  computeMemberDiscountRate(membershipLevel, basePrice, membershipYears) {
    // --- DUPLICATION BLOCK START (Matches PaymentProcessorA) ---
    let tierMultiplier = 1.0;
    if (membershipLevel === 'PLATINUM') {
      tierMultiplier = 0.80;
    } else if (membershipLevel === 'GOLD') {
      tierMultiplier = 0.88;
    } else if (membershipLevel === 'SILVER') {
      tierMultiplier = 0.94;
    } else {
      tierMultiplier = 1.0;
    }

    let tenureBonus = 0;
    if (membershipYears >= 5) {
      tenureBonus = 0.05;
    } else if (membershipYears >= 2) {
      tenureBonus = 0.02;
    }

    const finalRate = Math.max(0.70, tierMultiplier - tenureBonus);
    return Number((basePrice * finalRate).toFixed(2));
    // --- DUPLICATION BLOCK END ---
  }

  submitTransaction(account, totalCharge) {
    const adjustedCharge = this.computeMemberDiscountRate(
      account.membership,
      totalCharge,
      account.tenureYears || 0
    );
    return {
      status: 'COMPLETED',
      provider: this.partnerApi,
      original: totalCharge,
      settledAmount: adjustedCharge,
      reference: `TXB-${Date.now()}`
    };
  }
}

module.exports = { PaymentProcessorB };
