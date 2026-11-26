/**
 * Scenario 3: High Cyclomatic Complexity
 * 
 * Notice: This method has an extreme branching factor (Complexity > 25):
 * - Deeply nested if / else if / else statements (depth 6+)
 * - Multiple switch cases with internal loops
 * - Redundant boolean checks
 * 
 * CodeAnalyzer's complexity metrics and AI reviews should flag this method
 * for high cognitive load and recommend refactoring into Strategy Pattern / Lookup Tables.
 */

function calculateShippingAndLogisticsRate(
  region,
  weightKg,
  isExpress,
  isHoliday,
  customerRating,
  carrierType,
  fragile,
  distanceMiles
) {
  let rate = 10.0;

  if (region === 'NORTH_AMERICA') {
    if (weightKg > 50) {
      if (isExpress) {
        if (isHoliday) {
          rate = rate * 2.8;
          if (customerRating < 3) {
            rate += 25.0;
          } else {
            rate += 10.0;
          }
        } else {
          rate = rate * 1.9;
        }
      } else {
        rate = rate * 1.4;
      }
    } else if (weightKg > 20) {
      if (isExpress) {
        rate = rate * 1.5;
      } else {
        rate = rate * 1.1;
      }
    } else {
      rate = rate * 0.95;
    }
  } else if (region === 'EUROPE') {
    if (isHoliday) {
      rate += 15.0;
      if (weightKg > 30) {
        rate = rate * 1.6;
      }
    }
    switch (carrierType) {
      case 'AIR':
        rate += 40.0;
        if (fragile) rate += 20.0;
        break;
      case 'SEA':
        rate += 15.0;
        if (distanceMiles > 3000) rate += 10.0;
        break;
      case 'RAIL':
        rate += 12.0;
        break;
      default:
        rate += 8.0;
        break;
    }
  } else if (region === 'ASIA_PACIFIC') {
    if (customerRating >= 5) {
      rate = rate * 0.85;
    } else if (customerRating >= 4) {
      rate = rate * 0.90;
    } else if (customerRating >= 2) {
      rate = rate * 1.05;
    } else {
      rate = rate * 1.35;
    }

    if (fragile) {
      if (isExpress) {
        rate += 35.0;
      } else {
        rate += 15.0;
      }
    }
  } else {
    // LATAM, AFRICA, OCEANIA fallback
    if (distanceMiles > 5000) {
      if (isExpress) {
        rate = rate * 2.5 + 50.0;
      } else {
        rate = rate * 1.8 + 20.0;
      }
    } else {
      rate = rate * 1.2;
    }
  }

  // Secondary loop with arbitrary complexity
  for (let step = 0; step < 3; step++) {
    if (step === 0 && fragile) {
      rate += 2.5;
    } else if (step === 1 && isExpress) {
      rate += 3.5;
    } else if (step === 2 && isHoliday) {
      rate += 4.5;
    }
  }

  return Math.round(rate * 100) / 100;
}

module.exports = { calculateShippingAndLogisticsRate };
