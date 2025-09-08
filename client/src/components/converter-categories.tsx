import React from 'react';

const converterCategories = {
  common: [
    'Length Converter',
    'Weight and Mass Converter',
    'Volume Converter',
    'Temperature Converter',
    'Area Converter',
    'Pressure Converter',
    'Energy Converter',
    'Volume - Dry Converter',
    'Currency Converter',
    'Case Converter',
    'Power Converter',
    'Force Converter',
    'Time Converter',
    'Speed Converter',
    'Angle Converter',
    'Fuel Consumption Converter',
    'Numbers Converter',
    'Data Storage Converter',
  ],
  engineering: [
    'Velocity - Angular Converter',
    'Acceleration Converter',
    'Acceleration - Angular Converter',
    'Density Converter',
    'Specific Volume Converter',
    'Moment of Inertia Converter',
    'Moment of Force Converter',
    'Torque Converter',
  ],
  heat: [
    'Fuel Efficiency - Mass Converter',
    'Fuel Efficiency - Volume Converter',
    'Temperature Interval Converter',
    'Thermal Expansion Converter',
    'Thermal Resistance Converter',
    'Thermal Conductivity Converter',
    'Specific Heat Capacity Converter',
    'Heat Density Converter',
    'Heat Flux Density Converter',
    'Heat Transfer Coefficient Converter',
  ],
  fluids: [
    'Flow Converter',
    'Flow - Mass Converter',
    'Flow - Molar Converter',
    'Mass Flux Density Converter',
    'Concentration - Molar Converter',
    'Concentration - Solution Converter',
    'Viscosity - Dynamic Converter',
    'Viscosity - Kinematic Converter',
    'Surface Tension Converter',
    'Permeability Converter',
  ],
  light: [
    'Luminance Converter',
    'Luminous Intensity Converter',
    'Illumination Converter',
    'Digital Image Resolution Converter',
    'Frequency Wavelength Converter',
  ],
  electricity: [
    'Charge Converter',
    'Linear Charge Density Converter',
    'Surface Charge Density Converter',
    'Volume Charge Density Converter',
    'Current Converter',
    'Linear Current Density Converter',
    'Surface Current Density Converter',
    'Electric Field Strength Converter',
    'Electric Potential Converter',
    'Electric Resistance Converter',
    'Electric Resistivity Converter',
    'Electric Conductance Converter',
    'Electric Conductivity Converter',
    'Electrostatic Capacitance',
    'Inductance Converter',
  ],
  magnetism: [
    'Magnetomotive Force Converter',
    'Magnetic Field Strength Converter',
    'Magnetic Flux Converter',
    'Magnetic Flux Density Converter',
  ],
  radiology: [
    'Radiation Converter',
    'Radiation-Activity Converter',
    'Radiation-Exposure Converter',
    'Radiation-Absorbed Dose Converter',
  ],
  other: [
    'Prefixes Converter',
    'Data Transfer Converter',
    'Sound Converter',
    'Typography Converter',
    'Volume - Lumber Converter',
  ],
};

export function ConverterCategories() {
  const getCategoryIcon = (categoryName: string) => {
    const icons: { [key: string]: string } = {
      'Common Converters': '⭐',
      'Engineering Converters': '⚙️',
      'Heat Converters': '🔥',
      'Fluids Converters': '💧',
      'Light Converters': '💡',
      'Electricity Converters': '⚡',
      'Magnetism Converters': '🧲',
      'Radiology Converters': '☢️',
      'Other Converters': '🔧'
    };
    return icons[categoryName] || '📊';
  };

  const renderCategorySection = (title: string, items: string[], showTitle = true) => (
    <div className="mb-8">
      {showTitle && (
        <h4 className="flex items-center gap-2 text-xl font-bold mb-4 text-foreground">
          <span className="text-2xl">{getCategoryIcon(title)}</span>
          {title}
        </h4>
      )}
      <div className="grid gap-2">
        {items.map((converter, index) => (
          <a
            key={index}
            href="#"
            className="converter-link flex items-center gap-3 text-foreground hover:text-primary py-3 px-4 rounded-lg transition-all duration-200 group bg-background/50 hover:bg-primary/5"
            data-testid={`converter-${converter.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <div className="w-2 h-2 bg-primary/40 rounded-full group-hover:bg-primary group-hover:scale-150 transition-all duration-200"></div>
            <span className="text-base font-medium">
              {converter}
            </span>
            <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="w-1 h-4 bg-primary/60 rounded-full"></div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="flex gap-1">
            <span className="text-2xl animate-bounce" style={{ animationDelay: '0s' }}>📊</span>
            <span className="text-2xl animate-bounce" style={{ animationDelay: '0.1s' }}>⚡</span>
            <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>🔧</span>
          </div>
          <h3 className="text-3xl font-bold text-foreground">Unit Converters — Full Versions</h3>
        </div>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Explore our complete collection of professional-grade conversion tools across all measurement categories
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left Column */}
        <div className="space-y-8">
          {renderCategorySection('Common Converters', converterCategories.common.slice(0, 9))}
          {renderCategorySection('Engineering Converters', converterCategories.engineering)}
          {renderCategorySection('Heat Converters', converterCategories.heat)}
          {renderCategorySection('Fluids Converters', converterCategories.fluids)}
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Remaining common converters without title */}
          {renderCategorySection('Common Converters', converterCategories.common.slice(9), false)}
          {renderCategorySection('Light Converters', converterCategories.light)}
          {renderCategorySection('Electricity Converters', converterCategories.electricity)}
          {renderCategorySection('Magnetism Converters', converterCategories.magnetism)}
          {renderCategorySection('Radiology Converters', converterCategories.radiology)}
          {renderCategorySection('Other Converters', converterCategories.other)}
        </div>
      </div>

      {/* Footer Stats */}
      <div className="mt-16 pt-8 border-t border-border/20">
        <div className="text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-primary rounded-full text-white shadow-lg">
            <div className="text-center">
              <div className="text-2xl font-bold">80+</div>
              <div className="text-sm opacity-90">Converters</div>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <div className="text-center">
              <div className="text-2xl font-bold">9</div>
              <div className="text-sm opacity-90">Categories</div>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <div className="text-center">
              <div className="text-2xl font-bold">∞</div>
              <div className="text-sm opacity-90">Precision</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
