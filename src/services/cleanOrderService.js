/**
 * Scenario 1: Clean Baseline Code
 * 
 * Characteristics:
 * - Single Responsibility Principle (SRP)
 * - Pure, deterministic helper functions
 * - Clear validation with meaningful error messages
 * - Proper JSDoc documentation
 * - Cyclomatic complexity < 5 per method
 * - Zero lint errors, 100% testable
 */

class CleanOrderService {
  constructor(taxRate = 0.08) {
    this.taxRate = taxRate;
  }

  /**
   * Validates an incoming order payload.
   * @param {Object} order 
   * @returns {boolean}
   */
  validateOrder(order) {
    if (!order || typeof order !== 'object') {
      throw new Error('Order payload must be a non-null object.');
    }
    if (!order.customerId || typeof order.customerId !== 'string') {
      throw new Error('Valid customerId is required.');
    }
    if (!Array.isArray(order.items) || order.items.length === 0) {
      throw new Error('Order must contain at least one item.');
    }
    return true;
  }

  /**
   * Calculates subtotal for all items.
   * @param {Array<{ price: number, quantity: number }>} items 
   * @returns {number}
   */
  calculateSubtotal(items) {
    return items.reduce((total, item) => {
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 0;
      return total + (price * quantity);
    }, 0);
  }

  /**
   * Applies tax rate to a subtotal.
   * @param {number} subtotal 
   * @returns {number}
   */
  calculateTax(subtotal) {
    return Number((subtotal * this.taxRate).toFixed(2));
  }

  /**
   * Orchestrates clean order processing.
   * @param {Object} order 
   * @returns {Object}
   */
  processOrder(order) {
    this.validateOrder(order);
    const subtotal = this.calculateSubtotal(order.items);
    const tax = this.calculateTax(subtotal);
    const total = Number((subtotal + tax).toFixed(2));

    return {
      orderId: `ORD-${Date.now()}`,
      customerId: order.customerId,
      subtotal,
      tax,
      total,
      status: 'PROCESSED'
    };
  }
}

module.exports = { CleanOrderService };
