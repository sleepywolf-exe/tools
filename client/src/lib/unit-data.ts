export interface Unit {
  id: string;
  name: string;
  symbol: string;
  factor?: number;
  offset?: number;
}

export interface UnitCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  units: Unit[];
}

// Conversion factors to base units
export const lengthUnits: Unit[] = [
  { id: 'meter', name: 'Meter', symbol: 'm', factor: 1 },
  { id: 'kilometer', name: 'Kilometer', symbol: 'km', factor: 1000 },
  { id: 'centimeter', name: 'Centimeter', symbol: 'cm', factor: 0.01 },
  { id: 'millimeter', name: 'Millimeter', symbol: 'mm', factor: 0.001 },
  { id: 'micrometer', name: 'Micrometer', symbol: 'μm', factor: 0.000001 },
  { id: 'nanometer', name: 'Nanometer', symbol: 'nm', factor: 0.000000001 },
  { id: 'mile', name: 'Mile', symbol: 'mi', factor: 1609.344 },
  { id: 'yard', name: 'Yard', symbol: 'yd', factor: 0.9144 },
  { id: 'foot', name: 'Foot', symbol: 'ft', factor: 0.3048 },
  { id: 'inch', name: 'Inch', symbol: 'in', factor: 0.0254 },
  { id: 'lightyear', name: 'Light Year', symbol: 'ly', factor: 9.461e15 },
];

export const temperatureUnits: Unit[] = [
  { id: 'celsius', name: 'Celsius', symbol: '°C' },
  { id: 'fahrenheit', name: 'Fahrenheit', symbol: '°F' },
  { id: 'kelvin', name: 'Kelvin', symbol: 'K' },
  { id: 'rankine', name: 'Rankine', symbol: '°R' },
];

export const areaUnits: Unit[] = [
  { id: 'square-meter', name: 'Square Meter', symbol: 'm²', factor: 1 },
  { id: 'square-kilometer', name: 'Square Kilometer', symbol: 'km²', factor: 1000000 },
  { id: 'square-centimeter', name: 'Square Centimeter', symbol: 'cm²', factor: 0.0001 },
  { id: 'square-millimeter', name: 'Square Millimeter', symbol: 'mm²', factor: 0.000001 },
  { id: 'square-foot', name: 'Square Foot', symbol: 'ft²', factor: 0.092903 },
  { id: 'square-inch', name: 'Square Inch', symbol: 'in²', factor: 0.00064516 },
  { id: 'acre', name: 'Acre', symbol: 'ac', factor: 4046.86 },
  { id: 'hectare', name: 'Hectare', symbol: 'ha', factor: 10000 },
];

export const volumeUnits: Unit[] = [
  { id: 'liter', name: 'Liter', symbol: 'L', factor: 1 },
  { id: 'milliliter', name: 'Milliliter', symbol: 'mL', factor: 0.001 },
  { id: 'gallon', name: 'Gallon (US)', symbol: 'gal', factor: 3.78541 },
  { id: 'quart', name: 'Quart', symbol: 'qt', factor: 0.946353 },
  { id: 'pint', name: 'Pint', symbol: 'pt', factor: 0.473176 },
  { id: 'cup', name: 'Cup', symbol: 'cup', factor: 0.236588 },
  { id: 'fluid-ounce', name: 'Fluid Ounce', symbol: 'fl oz', factor: 0.0295735 },
  { id: 'cubic-meter', name: 'Cubic Meter', symbol: 'm³', factor: 1000 },
  { id: 'cubic-foot', name: 'Cubic Foot', symbol: 'ft³', factor: 28.3168 },
  { id: 'cubic-inch', name: 'Cubic Inch', symbol: 'in³', factor: 0.0163871 },
];

export const weightUnits: Unit[] = [
  { id: 'kilogram', name: 'Kilogram', symbol: 'kg', factor: 1 },
  { id: 'gram', name: 'Gram', symbol: 'g', factor: 0.001 },
  { id: 'pound', name: 'Pound', symbol: 'lb', factor: 0.453592 },
  { id: 'ounce', name: 'Ounce', symbol: 'oz', factor: 0.0283495 },
  { id: 'ton', name: 'Ton (US)', symbol: 'ton', factor: 907.185 },
  { id: 'metric-ton', name: 'Metric Ton', symbol: 't', factor: 1000 },
  { id: 'stone', name: 'Stone', symbol: 'st', factor: 6.35029 },
];

export const timeUnits: Unit[] = [
  { id: 'second', name: 'Second', symbol: 's', factor: 1 },
  { id: 'minute', name: 'Minute', symbol: 'min', factor: 60 },
  { id: 'hour', name: 'Hour', symbol: 'h', factor: 3600 },
  { id: 'day', name: 'Day', symbol: 'd', factor: 86400 },
  { id: 'week', name: 'Week', symbol: 'wk', factor: 604800 },
  { id: 'month', name: 'Month', symbol: 'mo', factor: 2629746 },
  { id: 'year', name: 'Year', symbol: 'yr', factor: 31556952 },
];

export const pressureUnits: Unit[] = [
  { id: 'pascal', name: 'Pascal', symbol: 'Pa', factor: 1 },
  { id: 'kilopascal', name: 'Kilopascal', symbol: 'kPa', factor: 1000 },
  { id: 'megapascal', name: 'Megapascal', symbol: 'MPa', factor: 1000000 },
  { id: 'bar', name: 'Bar', symbol: 'bar', factor: 100000 },
  { id: 'atmosphere', name: 'Atmosphere', symbol: 'atm', factor: 101325 },
  { id: 'psi', name: 'Pound per Square Inch', symbol: 'psi', factor: 6895 },
  { id: 'torr', name: 'Torr', symbol: 'Torr', factor: 133.322 },
  { id: 'mmhg', name: 'Millimeter of Mercury', symbol: 'mmHg', factor: 133.322 },
];

export const energyUnits: Unit[] = [
  { id: 'joule', name: 'Joule', symbol: 'J', factor: 1 },
  { id: 'kilojoule', name: 'Kilojoule', symbol: 'kJ', factor: 1000 },
  { id: 'calorie', name: 'Calorie', symbol: 'cal', factor: 4.184 },
  { id: 'kilocalorie', name: 'Kilocalorie', symbol: 'kcal', factor: 4184 },
  { id: 'watt-hour', name: 'Watt Hour', symbol: 'Wh', factor: 3600 },
  { id: 'kilowatt-hour', name: 'Kilowatt Hour', symbol: 'kWh', factor: 3600000 },
  { id: 'btu', name: 'British Thermal Unit', symbol: 'BTU', factor: 1055 },
  { id: 'foot-pound', name: 'Foot Pound', symbol: 'ft⋅lbf', factor: 1.356 },
];

export const speedUnits: Unit[] = [
  { id: 'meter-per-second', name: 'Meter per Second', symbol: 'm/s', factor: 1 },
  { id: 'kilometer-per-hour', name: 'Kilometer per Hour', symbol: 'km/h', factor: 0.277778 },
  { id: 'mile-per-hour', name: 'Mile per Hour', symbol: 'mph', factor: 0.44704 },
  { id: 'foot-per-second', name: 'Foot per Second', symbol: 'ft/s', factor: 0.3048 },
  { id: 'knot', name: 'Knot', symbol: 'kn', factor: 0.514444 },
  { id: 'mach', name: 'Mach', symbol: 'Ma', factor: 343 },
];

export const powerUnits: Unit[] = [
  { id: 'watt', name: 'Watt', symbol: 'W', factor: 1 },
  { id: 'kilowatt', name: 'Kilowatt', symbol: 'kW', factor: 1000 },
  { id: 'megawatt', name: 'Megawatt', symbol: 'MW', factor: 1000000 },
  { id: 'horsepower', name: 'Horsepower', symbol: 'hp', factor: 745.7 },
  { id: 'btu-per-hour', name: 'BTU per Hour', symbol: 'BTU/h', factor: 0.293 },
];

export const forceUnits: Unit[] = [
  { id: 'newton', name: 'Newton', symbol: 'N', factor: 1 },
  { id: 'kilonewton', name: 'Kilonewton', symbol: 'kN', factor: 1000 },
  { id: 'pound-force', name: 'Pound Force', symbol: 'lbf', factor: 4.448 },
  { id: 'kilogram-force', name: 'Kilogram Force', symbol: 'kgf', factor: 9.807 },
  { id: 'dyne', name: 'Dyne', symbol: 'dyn', factor: 0.00001 },
];

export const angleUnits: Unit[] = [
  { id: 'degree', name: 'Degree', symbol: '°', factor: 1 },
  { id: 'radian', name: 'Radian', symbol: 'rad', factor: 57.2958 },
  { id: 'gradian', name: 'Gradian', symbol: 'grd', factor: 0.9 },
  { id: 'turn', name: 'Turn', symbol: 'tr', factor: 360 },
  { id: 'arcminute', name: 'Arcminute', symbol: "'", factor: 0.0167 },
  { id: 'arcsecond', name: 'Arcsecond', symbol: '"', factor: 0.000278 },
];

export const dataStorageUnits: Unit[] = [
  { id: 'byte', name: 'Byte', symbol: 'B', factor: 1 },
  { id: 'kilobyte', name: 'Kilobyte', symbol: 'KB', factor: 1024 },
  { id: 'megabyte', name: 'Megabyte', symbol: 'MB', factor: 1048576 },
  { id: 'gigabyte', name: 'Gigabyte', symbol: 'GB', factor: 1073741824 },
  { id: 'terabyte', name: 'Terabyte', symbol: 'TB', factor: 1099511627776 },
  { id: 'petabyte', name: 'Petabyte', symbol: 'PB', factor: 1125899906842624 },
  { id: 'bit', name: 'Bit', symbol: 'bit', factor: 0.125 },
  { id: 'kilobit', name: 'Kilobit', symbol: 'Kbit', factor: 128 },
];

export const fuelConsumptionUnits: Unit[] = [
  { id: 'liter-per-100km', name: 'Liter per 100 km', symbol: 'L/100km', factor: 1 },
  { id: 'mile-per-gallon-us', name: 'Mile per Gallon (US)', symbol: 'mpg (US)', factor: 235.214 },
  { id: 'mile-per-gallon-uk', name: 'Mile per Gallon (UK)', symbol: 'mpg (UK)', factor: 282.481 },
  { id: 'kilometer-per-liter', name: 'Kilometer per Liter', symbol: 'km/L', factor: 100 },
];

export const densityUnits: Unit[] = [
  { id: 'kg-per-cubic-meter', name: 'Kilogram per Cubic Meter', symbol: 'kg/m³', factor: 1 },
  { id: 'gram-per-cubic-cm', name: 'Gram per Cubic Centimeter', symbol: 'g/cm³', factor: 1000 },
  { id: 'pound-per-cubic-foot', name: 'Pound per Cubic Foot', symbol: 'lb/ft³', factor: 16.018 },
  { id: 'ounce-per-cubic-inch', name: 'Ounce per Cubic Inch', symbol: 'oz/in³', factor: 1729.994 },
];

export const accelerationUnits: Unit[] = [
  { id: 'meter-per-second-squared', name: 'Meter per Second Squared', symbol: 'm/s²', factor: 1 },
  { id: 'foot-per-second-squared', name: 'Foot per Second Squared', symbol: 'ft/s²', factor: 0.3048 },
  { id: 'g-force', name: 'G-Force', symbol: 'g', factor: 9.80665 },
  { id: 'galileo', name: 'Galileo', symbol: 'Gal', factor: 0.01 },
];

export const electricalUnits: Unit[] = [
  { id: 'volt', name: 'Volt', symbol: 'V', factor: 1 },
  { id: 'millivolt', name: 'Millivolt', symbol: 'mV', factor: 0.001 },
  { id: 'kilovolt', name: 'Kilovolt', symbol: 'kV', factor: 1000 },
  { id: 'ampere', name: 'Ampere', symbol: 'A', factor: 1 },
  { id: 'milliampere', name: 'Milliampere', symbol: 'mA', factor: 0.001 },
  { id: 'ohm', name: 'Ohm', symbol: 'Ω', factor: 1 },
  { id: 'kilohm', name: 'Kilohm', symbol: 'kΩ', factor: 1000 },
  { id: 'megohm', name: 'Megohm', symbol: 'MΩ', factor: 1000000 },
];

export const currencyUnits: Unit[] = [
  { id: 'usd', name: 'US Dollar', symbol: '$', factor: 1 },
  { id: 'eur', name: 'Euro', symbol: '€', factor: 0.85 },
  { id: 'gbp', name: 'British Pound', symbol: '£', factor: 0.78 },
  { id: 'jpy', name: 'Japanese Yen', symbol: '¥', factor: 110 },
  { id: 'cad', name: 'Canadian Dollar', symbol: 'C$', factor: 1.25 },
  { id: 'aud', name: 'Australian Dollar', symbol: 'A$', factor: 1.35 },
];

export const unitCategories: UnitCategory[] = [
  { id: 'length', name: 'Length', slug: 'length', description: 'Distance and length measurements', units: lengthUnits },
  { id: 'temperature', name: 'Temperature', slug: 'temperature', description: 'Temperature measurements', units: temperatureUnits },
  { id: 'area', name: 'Area', slug: 'area', description: 'Area and surface measurements', units: areaUnits },
  { id: 'volume', name: 'Volume', slug: 'volume', description: 'Volume and capacity measurements', units: volumeUnits },
  { id: 'weight', name: 'Weight', slug: 'weight', description: 'Weight and mass measurements', units: weightUnits },
  { id: 'time', name: 'Time', slug: 'time', description: 'Time duration measurements', units: timeUnits },
  { id: 'pressure', name: 'Pressure', slug: 'pressure', description: 'Pressure and force per unit area', units: pressureUnits },
  { id: 'energy', name: 'Energy', slug: 'energy', description: 'Energy, work, and heat measurements', units: energyUnits },
  { id: 'speed', name: 'Speed', slug: 'speed', description: 'Velocity and speed measurements', units: speedUnits },
  { id: 'power', name: 'Power', slug: 'power', description: 'Power and energy rate measurements', units: powerUnits },
  { id: 'force', name: 'Force', slug: 'force', description: 'Force and mechanical measurements', units: forceUnits },
  { id: 'angle', name: 'Angle', slug: 'angle', description: 'Angular measurements and rotations', units: angleUnits },
  { id: 'data-storage', name: 'Data Storage', slug: 'data-storage', description: 'Digital storage and memory units', units: dataStorageUnits },
  { id: 'fuel-consumption', name: 'Fuel Consumption', slug: 'fuel-consumption', description: 'Fuel efficiency measurements', units: fuelConsumptionUnits },
  { id: 'density', name: 'Density', slug: 'density', description: 'Mass per unit volume measurements', units: densityUnits },
  { id: 'acceleration', name: 'Acceleration', slug: 'acceleration', description: 'Rate of velocity change', units: accelerationUnits },
  { id: 'electrical', name: 'Electrical', slug: 'electrical', description: 'Electrical measurements (voltage, current, resistance)', units: electricalUnits },
  { id: 'currency', name: 'Currency', slug: 'currency', description: 'International currency exchange', units: currencyUnits },
];

// Converter mapping for navigation and functionality
export const converterMapping: { [key: string]: { category: string; slug: string } } = {
  'Length Converter': { category: 'length', slug: 'length' },
  'Weight and Mass Converter': { category: 'weight', slug: 'weight' },
  'Volume Converter': { category: 'volume', slug: 'volume' },
  'Temperature Converter': { category: 'temperature', slug: 'temperature' },
  'Area Converter': { category: 'area', slug: 'area' },
  'Pressure Converter': { category: 'pressure', slug: 'pressure' },
  'Energy Converter': { category: 'energy', slug: 'energy' },
  'Time Converter': { category: 'time', slug: 'time' },
  'Speed Converter': { category: 'speed', slug: 'speed' },
  'Power Converter': { category: 'power', slug: 'power' },
  'Force Converter': { category: 'force', slug: 'force' },
  'Angle Converter': { category: 'angle', slug: 'angle' },
  'Data Storage Converter': { category: 'data-storage', slug: 'data-storage' },
  'Fuel Consumption Converter': { category: 'fuel-consumption', slug: 'fuel-consumption' },
  'Density Converter': { category: 'density', slug: 'density' },
  'Acceleration Converter': { category: 'acceleration', slug: 'acceleration' },
  'Electric Potential Converter': { category: 'electrical', slug: 'electrical' },
  'Electric Resistance Converter': { category: 'electrical', slug: 'electrical' },
  'Current Converter': { category: 'electrical', slug: 'electrical' },
  'Currency Converter': { category: 'currency', slug: 'currency' },
};

export const commonConversions = [
  { label: 'cm to inches', from: 'centimeter', to: 'inch', category: 'length' },
  { label: 'kg to lbs', from: 'kilogram', to: 'pound', category: 'weight' },
  { label: 'Celsius to Fahrenheit', from: 'celsius', to: 'fahrenheit', category: 'temperature' },
  { label: 'mm to inches', from: 'millimeter', to: 'inch', category: 'length' },
  { label: 'meters to feet', from: 'meter', to: 'foot', category: 'length' },
  { label: 'km to miles', from: 'kilometer', to: 'mile', category: 'length' },
  { label: 'cm to feet', from: 'centimeter', to: 'foot', category: 'length' },
  { label: 'grams to ounces', from: 'gram', to: 'ounce', category: 'weight' },
  { label: 'inches to feet', from: 'inch', to: 'foot', category: 'length' },
  { label: 'liters to gallons', from: 'liter', to: 'gallon', category: 'volume' },
  { label: 'pounds to ounces', from: 'pound', to: 'ounce', category: 'weight' },
  { label: 'acres to square feet', from: 'acre', to: 'square-foot', category: 'area' },
  { label: 'meters to yards', from: 'meter', to: 'yard', category: 'length' },
  { label: 'mL to cups', from: 'milliliter', to: 'cup', category: 'volume' },
  { label: 'inches to cm', from: 'inch', to: 'centimeter', category: 'length' },
  { label: 'lbs to kg', from: 'pound', to: 'kilogram', category: 'weight' },
  { label: 'Fahrenheit to Celsius', from: 'fahrenheit', to: 'celsius', category: 'temperature' },
  { label: 'inches to mm', from: 'inch', to: 'millimeter', category: 'length' },
  { label: 'feet to meters', from: 'foot', to: 'meter', category: 'length' },
  { label: 'miles to km', from: 'mile', to: 'kilometer', category: 'length' },
  { label: 'feet to cm', from: 'foot', to: 'centimeter', category: 'length' },
  { label: 'ounces to grams', from: 'ounce', to: 'gram', category: 'weight' },
  { label: 'feet to inches', from: 'foot', to: 'inch', category: 'length' },
  { label: 'gallons to liters', from: 'gallon', to: 'liter', category: 'volume' },
  { label: 'ounces to pounds', from: 'ounce', to: 'pound', category: 'weight' },
  { label: 'square feet to acres', from: 'square-foot', to: 'acre', category: 'area' },
  { label: 'yards to meters', from: 'yard', to: 'meter', category: 'length' },
  { label: 'cups to mL', from: 'cup', to: 'milliliter', category: 'volume' },
];
