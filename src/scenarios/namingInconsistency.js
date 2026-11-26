/**
 * Scenario 8: Naming & Letter Casing Inconsistency
 * 
 * In this project, the expected standard is camelCase for functions, variables, and parameters,
 * and PascalCase for classes.
 * 
 * This file intentionally violates that convention with mixed, inconsistent styles:
 * - snake_case function: calculate_order_shipping_tax
 * - snake_case parameters: order_subtotal, customer_region_code
 * - PascalCase parameter: Is_Express_Delivery
 * - Inconsistent object keys: { tracking_number: ..., FinalEstimatedCost: ... }
 */

// Violation 1 & 2: snake_case function name and snake_case / PascalCase parameters
function calculate_order_shipping_tax(order_subtotal, customer_region_code, Is_Express_Delivery) {
  // Violation 3: Mixed casing variable
  let calculated_TAX_amount = 0;

  if (customer_region_code === 'US_NY') {
    calculated_TAX_amount = order_subtotal * 0.08875;
  } else {
    calculated_TAX_amount = order_subtotal * 0.05;
  }

  if (Is_Express_Delivery) {
    calculated_TAX_amount += 10.0;
  }

  // Violation 4: Inconsistent property casing in returned contract
  return {
    order_id: `ORD-${Date.now()}`,
    final_tax_amount: Number(calculated_TAX_amount.toFixed(2)),
    CustomerRegion: customer_region_code
  };
}

module.exports = { calculate_order_shipping_tax };
