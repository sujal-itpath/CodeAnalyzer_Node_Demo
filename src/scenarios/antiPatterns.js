/**
 * Scenario 5: Common Anti-Patterns & Quality Warnings
 * 
 * This file contains:
 * 1. Swallowed errors (empty catch blocks)
 * 2. Unused variables & dead parameters
 * 3. Unhandled floating promise rejections
 * 4. Console.log pollution in core business logic
 * 5. Type coercion traps (using == instead of ===)
 */

function processCustomerFeedback(feedback, rating, unusedParam) {
  // 1. Unused variable
  const internalAuditCode = 'AUDIT_9988_TEMP';

  // 2. Loose equality check
  // eslint-disable-next-line eqeqeq
  if (rating == '5') {
    // 3. Console.log in production business code
    console.log('Customer gave perfect rating:', feedback);
  }

  // 4. Swallowed exception without logging or re-throwing
  try {
    const parsed = JSON.parse(feedback);
    if (!parsed) {
      throw new Error('Empty payload');
    }
  } catch (err) {
    // Anti-pattern: Empty catch block silently burying failure
  }

  // 5. Floating async promise without await or .catch handler
  triggerAsyncBackgroundNotification(feedback);

  return true;
}

function triggerAsyncBackgroundNotification(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload) {
        reject(new Error('Payload missing for async notification.'));
      } else {
        resolve({ delivered: true });
      }
    }, 10);
  });
}

module.exports = {
  processCustomerFeedback,
  triggerAsyncBackgroundNotification
};
