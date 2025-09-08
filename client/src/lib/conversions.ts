import { unitCategories, Unit } from './unit-data';

export function convertUnits(
  value: number,
  fromUnit: string,
  toUnit: string,
  category: string
): number {
  if (value === 0) return 0;

  const categoryData = unitCategories.find(cat => cat.id === category);
  if (!categoryData) throw new Error('Category not found');

  const fromUnitData = categoryData.units.find(u => u.id === fromUnit);
  const toUnitData = categoryData.units.find(u => u.id === toUnit);

  if (!fromUnitData || !toUnitData) throw new Error('Unit not found');

  // Special handling for temperature
  if (category === 'temperature') {
    return convertTemperature(value, fromUnit, toUnit);
  }

  // Special handling for currency (simplified - in real app would use live rates)
  if (category === 'currency') {
    return convertCurrency(value, fromUnit, toUnit);
  }

  // Special handling for fuel consumption (inverse relationship)
  if (category === 'fuel-consumption') {
    return convertFuelConsumption(value, fromUnit, toUnit);
  }

  // Standard factor-based conversion
  if (fromUnitData.factor && toUnitData.factor) {
    const baseValue = value * fromUnitData.factor;
    return baseValue / toUnitData.factor;
  }

  return value;
}

function convertTemperature(value: number, fromUnit: string, toUnit: string): number {
  // Convert to Celsius first
  let celsius: number;
  
  switch (fromUnit) {
    case 'celsius':
      celsius = value;
      break;
    case 'fahrenheit':
      celsius = (value - 32) * 5/9;
      break;
    case 'kelvin':
      celsius = value - 273.15;
      break;
    case 'rankine':
      celsius = (value - 491.67) * 5/9;
      break;
    default:
      throw new Error('Unknown temperature unit');
  }

  // Convert from Celsius to target unit
  switch (toUnit) {
    case 'celsius':
      return celsius;
    case 'fahrenheit':
      return celsius * 9/5 + 32;
    case 'kelvin':
      return celsius + 273.15;
    case 'rankine':
      return celsius * 9/5 + 491.67;
    default:
      throw new Error('Unknown temperature unit');
  }
}

function convertCurrency(value: number, fromUnit: string, toUnit: string): number {
  // Simplified currency conversion - in a real app, you'd use live exchange rates
  const rates: { [key: string]: number } = {
    'usd': 1,
    'eur': 0.85,
    'gbp': 0.78,
    'jpy': 110,
    'cad': 1.25,
    'aud': 1.35,
  };

  const fromRate = rates[fromUnit] || 1;
  const toRate = rates[toUnit] || 1;
  
  // Convert to USD first, then to target currency
  const usdValue = value / fromRate;
  return usdValue * toRate;
}

function convertFuelConsumption(value: number, fromUnit: string, toUnit: string): number {
  // Fuel consumption has inverse relationships - need special handling
  const factors: { [key: string]: number } = {
    'liter-per-100km': 1,
    'mile-per-gallon-us': 235.214,
    'mile-per-gallon-uk': 282.481,
    'kilometer-per-liter': 100,
  };

  const fromFactor = factors[fromUnit];
  const toFactor = factors[toUnit];
  
  if (!fromFactor || !toFactor) return value;

  // For MPG conversions (inverse relationship)
  if (fromUnit.includes('mile-per-gallon') && toUnit === 'liter-per-100km') {
    return fromFactor / value;
  } else if (fromUnit === 'liter-per-100km' && toUnit.includes('mile-per-gallon')) {
    return toFactor / value;
  } else if (fromUnit === 'kilometer-per-liter' && toUnit === 'liter-per-100km') {
    return 100 / value;
  } else if (fromUnit === 'liter-per-100km' && toUnit === 'kilometer-per-liter') {
    return 100 / value;
  }
  
  // Standard conversion for similar units
  return (value * fromFactor) / toFactor;
}

export function formatResult(value: number): string {
  if (value === 0) return '0';
  
  const absValue = Math.abs(value);
  
  if (absValue < 0.01 && absValue > 0) {
    return value.toExponential(6);
  } else if (absValue > 1000000) {
    return value.toExponential(6);
  } else {
    return parseFloat(value.toFixed(8)).toString();
  }
}
