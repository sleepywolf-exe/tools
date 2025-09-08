import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLocation } from 'wouter';
import { converterMapping } from '@/lib/unit-data';

const converterCategories = {
  common: [
    'Length Converter', 'Weight and Mass Converter', 'Volume Converter', 'Temperature Converter',
    'Area Converter', 'Pressure Converter', 'Energy Converter', 'Volume - Dry Converter',
    'Currency Converter', 'Case Converter', 'Power Converter', 'Force Converter',
    'Time Converter', 'Speed Converter', 'Angle Converter', 'Fuel Consumption Converter',
    'Numbers Converter', 'Data Storage Converter'
  ],
  engineering: [
    'Velocity - Angular Converter', 'Acceleration Converter', 'Acceleration - Angular Converter',
    'Density Converter', 'Specific Volume Converter', 'Moment of Inertia Converter',
    'Moment of Force Converter', 'Torque Converter'
  ],
  heat: [
    'Fuel Efficiency - Mass Converter', 'Fuel Efficiency - Volume Converter',
    'Temperature Interval Converter', 'Thermal Expansion Converter',
    'Thermal Resistance Converter', 'Thermal Conductivity Converter',
    'Specific Heat Capacity Converter', 'Heat Density Converter',
    'Heat Flux Density Converter', 'Heat Transfer Coefficient Converter'
  ],
  fluids: [
    'Flow Converter', 'Flow - Mass Converter', 'Flow - Molar Converter',
    'Mass Flux Density Converter', 'Concentration - Molar Converter',
    'Concentration - Solution Converter', 'Viscosity - Dynamic Converter',
    'Viscosity - Kinematic Converter', 'Surface Tension Converter', 'Permeability Converter'
  ],
  light: [
    'Luminance Converter', 'Luminous Intensity Converter', 'Illumination Converter',
    'Digital Image Resolution Converter', 'Frequency Wavelength Converter'
  ],
  electricity: [
    'Charge Converter', 'Linear Charge Density Converter', 'Surface Charge Density Converter',
    'Volume Charge Density Converter', 'Current Converter', 'Linear Current Density Converter',
    'Surface Current Density Converter', 'Electric Field Strength Converter',
    'Electric Potential Converter', 'Electric Resistance Converter',
    'Electric Resistivity Converter', 'Electric Conductance Converter',
    'Electric Conductivity Converter', 'Electrostatic Capacitance', 'Inductance Converter'
  ],
  magnetism: [
    'Magnetomotive Force Converter', 'Magnetic Field Strength Converter',
    'Magnetic Flux Converter', 'Magnetic Flux Density Converter'
  ],
  radiology: [
    'Radiation Converter', 'Radiation-Activity Converter', 'Radiation-Exposure Converter',
    'Radiation-Absorbed Dose Converter'
  ],
  other: [
    'Prefixes Converter', 'Data Transfer Converter', 'Sound Converter',
    'Typography Converter', 'Volume - Lumber Converter'
  ]
};

const categoryIcons = {
  common: '⭐',
  engineering: '⚙️', 
  heat: '🔥',
  fluids: '💧',
  light: '💡',
  electricity: '⚡',
  magnetism: '🧲',
  radiology: '☢️',
  other: '🔧'
};

const categoryDescriptions = {
  common: 'Everyday conversions for length, weight, volume, temperature and more',
  engineering: 'Specialized tools for mechanical and structural engineering calculations',
  heat: 'Thermal properties, conductivity, and heat transfer measurements',
  fluids: 'Flow rates, viscosity, density, and fluid dynamics conversions',
  light: 'Optical measurements, luminance, and digital image properties',
  electricity: 'Electrical properties, resistance, voltage, and current conversions',
  magnetism: 'Magnetic field strength, flux, and electromagnetic properties',
  radiology: 'Radiation measurements and nuclear physics conversions',
  other: 'Additional specialized converters for various applications'
};

export function TabbedCategories() {
  const [activeTab, setActiveTab] = useState('common');
  const [location, navigate] = useLocation();

  const handleConverterClick = (converterName: string) => {
    const mapping = converterMapping[converterName];
    if (mapping) {
      navigate(`/converter/${mapping.slug}`);
    } else {
      // For converters not yet implemented, scroll to express converter
      document.getElementById('express-converter')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderConverterGrid = (converters: string[]) => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {converters.map((converter, index) => (
        <Card 
          key={index}
          onClick={() => handleConverterClick(converter)}
          className="card-hover p-6 cursor-pointer group bg-card/50 backdrop-blur-sm border border-border/30 rounded-xl"
          data-testid={`converter-card-${converter.replace(/\s+/g, '-').toLowerCase()}`}
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-primary/60 rounded-full group-hover:bg-primary group-hover:scale-150 transition-all duration-200"></div>
            <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
              {converter}
            </h4>
          </div>
          <div className="mt-2 text-sm text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            Click to use this converter →
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <section id="converter-categories" className="mb-20">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="flex gap-1">
            <span className="text-2xl animate-bounce" style={{ animationDelay: '0s' }}>📊</span>
            <span className="text-2xl animate-bounce" style={{ animationDelay: '0.1s' }}>⚡</span>
            <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>🔧</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground">Professional Converters</h2>
        </div>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Explore our complete collection of specialized conversion tools organized by category
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-9 gap-2 bg-secondary/50 p-2 rounded-2xl mb-8">
          {Object.entries(categoryIcons).map(([key, icon]) => (
            <TabsTrigger
              key={key}
              value={key}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-300 ${
                activeTab === key
                  ? 'bg-primary text-white shadow-lg'
                  : 'hover:bg-background/80'
              }`}
              data-testid={`tab-${key}`}
            >
              <span className="text-lg">{icon}</span>
              <span className="text-xs capitalize font-medium hidden sm:block">{key}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(converterCategories).map(([key, converters]) => (
          <TabsContent key={key} value={key} className="animate-fade-in">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{categoryIcons[key as keyof typeof categoryIcons]}</span>
                <h3 className="text-2xl font-bold text-foreground capitalize">
                  {key} Converters
                </h3>
                <Badge variant="secondary" className="ml-2">
                  {converters.length} tools
                </Badge>
              </div>
              <p className="text-muted-foreground text-lg max-w-4xl">
                {categoryDescriptions[key as keyof typeof categoryDescriptions]}
              </p>
            </div>
            
            {renderConverterGrid(converters)}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}