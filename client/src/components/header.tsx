import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Calculator, Menu, ChevronDown } from 'lucide-react';
import { useLocation } from 'wouter';
import { converterMapping } from '@/lib/unit-data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

const converterCategories = {
  common: [
    'Length Converter', 'Weight and Mass Converter', 'Volume Converter', 'Temperature Converter',
    'Area Converter', 'Pressure Converter', 'Energy Converter', 'Time Converter'
  ],
  engineering: [
    'Velocity - Angular Converter', 'Acceleration Converter', 'Density Converter', 'Torque Converter'
  ],
  heat: [
    'Temperature Interval Converter', 'Thermal Conductivity Converter', 'Specific Heat Capacity Converter'
  ],
  fluids: [
    'Flow Converter', 'Viscosity - Dynamic Converter', 'Surface Tension Converter'
  ],
  electricity: [
    'Charge Converter', 'Current Converter', 'Electric Potential Converter', 'Electric Resistance Converter'
  ],
  light: [
    'Luminance Converter', 'Illumination Converter', 'Digital Image Resolution Converter'
  ],
  magnetism: [
    'Magnetic Field Strength Converter', 'Magnetic Flux Converter', 'Magnetic Flux Density Converter'
  ],
  radiology: [
    'Radiation Converter', 'Radiation-Activity Converter', 'Radiation-Exposure Converter'
  ],
  other: [
    'Data Transfer Converter', 'Sound Converter', 'Typography Converter', 'Currency Converter'
  ]
};

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  const handleConverterClick = (converterName: string) => {
    const mapping = converterMapping[converterName];
    if (mapping) {
      navigate(`/converter/${mapping.slug}`);
    }
  };

  const renderDropdownMenu = (title: string, items: string[]) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="h-10 px-4 py-2 text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
          data-testid={`menu-${title.toLowerCase()}`}
        >
          {title}
          <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64 rounded-xl border border-border/50 bg-card/95 backdrop-blur-sm shadow-xl">
        {items.slice(0, 8).map((item, index) => (
          <DropdownMenuItem 
            key={index}
            className="cursor-pointer hover:bg-primary/10 rounded-lg m-1"
            onClick={() => handleConverterClick(item)}
            data-testid={`menu-item-${item.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <span className="mr-2">🔧</span>
            {item}
          </DropdownMenuItem>
        ))}
        {items.length > 8 && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-primary cursor-pointer">
              View All {title} →
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <Calculator className="w-10 h-10 text-primary animate-pulse-soft" />
              <div className="absolute inset-0 w-10 h-10 bg-primary/20 rounded-full blur-lg animate-pulse-soft"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                UnitConverter
              </h1>
              <div className="text-xs text-muted-foreground">Professional Edition</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {renderDropdownMenu('Common', converterCategories.common)}
            {renderDropdownMenu('Engineering', converterCategories.engineering)}
            {renderDropdownMenu('Heat', converterCategories.heat)}
            {renderDropdownMenu('Fluids', converterCategories.fluids)}
            {renderDropdownMenu('Electricity', converterCategories.electricity)}
            {renderDropdownMenu('Light', converterCategories.light)}
            {renderDropdownMenu('Magnetism', converterCategories.magnetism)}
            {renderDropdownMenu('Radiology', converterCategories.radiology)}
            {renderDropdownMenu('Other', converterCategories.other)}
          </nav>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10" data-testid="mobile-menu-trigger">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-card/95 backdrop-blur-xl">
                <div className="flex flex-col space-y-4 mt-8">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/30">
                    <Calculator className="w-8 h-8 text-primary" />
                    <div>
                      <div className="font-bold text-foreground">UnitConverter</div>
                      <div className="text-xs text-muted-foreground">Professional Edition</div>
                    </div>
                  </div>
                  
                  {Object.entries(converterCategories).map(([key, items]) => (
                    <div key={key} className="space-y-2">
                      <h3 className="font-semibold text-foreground capitalize">{key} Converters</h3>
                      <div className="space-y-1 ml-4">
                        {items.slice(0, 4).map((item, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              handleConverterClick(item);
                              setIsMobileMenuOpen(false);
                            }}
                            className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1 text-left w-full"
                            data-testid={`mobile-menu-${item.replace(/\s+/g, '-').toLowerCase()}`}
                          >
                            {item}
                          </button>
                        ))}
                        {items.length > 4 && (
                          <div className="text-xs text-primary cursor-pointer">
                            +{items.length - 4} more →
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}