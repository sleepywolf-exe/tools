import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { ArrowLeftRight, Calculator } from 'lucide-react';
import { unitCategories } from '@/lib/unit-data';
import { convertUnits, formatResult } from '@/lib/conversions';

interface ConverterProps {
  categoryId: string;
}

export default function Converter({ categoryId }: ConverterProps) {
  const [location, navigate] = useLocation();
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  const [fromValue, setFromValue] = useState<string>('1');
  const [toValue, setToValue] = useState<string>('');

  const category = unitCategories.find(cat => cat.slug === categoryId);

  useEffect(() => {
    if (category) {
      setFromUnit(category.units[0]?.id || '');
      setToUnit(category.units[1]?.id || category.units[0]?.id || '');
    }
  }, [category]);

  useEffect(() => {
    if (fromValue && fromUnit && toUnit && category) {
      try {
        const numValue = parseFloat(fromValue) || 0;
        const result = convertUnits(numValue, fromUnit, toUnit, category.id);
        setToValue(formatResult(result));
      } catch (error) {
        setToValue('Error');
      }
    }
  }, [fromValue, fromUnit, toUnit, category]);

  const handleSwapUnits = () => {
    const tempUnit = fromUnit;
    const tempValue = fromValue;
    setFromUnit(toUnit);
    setToUnit(tempUnit);
    setFromValue(toValue);
  };

  if (!category) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <header className="border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <Calculator className="w-12 h-12 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Unit Converter</h1>
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Category Not Found</h2>
            <Button onClick={() => navigate('/')} data-testid="button-back-home">
              Back to Home
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Enhanced Header */}
      <header className="gradient-hero border-b border-border/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Calculator className="w-12 h-12 text-white animate-pulse-soft" />
                <div className="absolute inset-0 w-12 h-12 bg-white/20 rounded-full blur-lg animate-pulse-soft"></div>
              </div>
              <div>
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-2xl font-bold text-white hover:text-white/90"
                  onClick={() => navigate('/')}
                  data-testid="link-home"
                >
                  UnitConverter
                </Button>
                <div className="text-sm text-white/70">Professional Edition</div>
              </div>
            </div>
            <Button 
              onClick={() => navigate('/')}
              variant="secondary"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-sm"
              data-testid="button-back-home"
            >
              ← Back to Home
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 gradient-primary bg-clip-text text-transparent">
            {category.name} Converter
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{category.description}</p>
        </div>

        {/* Main Converter */}
        <Card className="card-hover shadow-strong border border-border/30 rounded-3xl p-10 bg-card/80 backdrop-blur-sm mb-12">
          <div className="grid lg:grid-cols-3 gap-8 items-end">
            <div className="space-y-4">
              <Label className="block text-xl font-semibold mb-4 text-foreground">From:</Label>
              <Select value={fromUnit} onValueChange={setFromUnit}>
                <SelectTrigger className="w-full text-lg h-16 border-2 border-border/50 rounded-xl hover:border-primary/50 transition-colors" data-testid="select-from-unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-2 border-border/50">
                  {category.units.map((unit) => (
                    <SelectItem key={unit.id} value={unit.id} className="text-lg py-4">
                      {unit.name} ({unit.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="relative">
                <Input
                  type="number"
                  value={fromValue}
                  onChange={(e) => setFromValue(e.target.value)}
                  className="input-glow w-full text-xl h-16 border-2 border-border/50 rounded-xl bg-background/50 backdrop-blur-sm"
                  placeholder="Enter value"
                  data-testid="input-from-value"
                />
                <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none">
                  <span className="text-lg text-muted-foreground font-medium">
                    {category.units.find(u => u.id === fromUnit)?.symbol}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center items-center">
              <Button
                onClick={handleSwapUnits}
                variant="outline"
                size="icon"
                className="h-20 w-20 rounded-full border-2 border-primary/20 bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-white hover:scale-110 transition-all duration-300 shadow-lg"
                data-testid="button-swap-units"
              >
                <ArrowLeftRight className="h-8 w-8" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <Label className="block text-xl font-semibold mb-4 text-foreground">To:</Label>
              <Select value={toUnit} onValueChange={setToUnit}>
                <SelectTrigger className="w-full text-lg h-16 border-2 border-border/50 rounded-xl hover:border-primary/50 transition-colors" data-testid="select-to-unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-2 border-border/50">
                  {category.units.map((unit) => (
                    <SelectItem key={unit.id} value={unit.id} className="text-lg py-4">
                      {unit.name} ({unit.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="relative">
                <Input
                  type="text"
                  value={toValue}
                  className="w-full text-xl h-16 border-2 border-border/50 rounded-xl bg-gradient-secondary font-bold text-foreground"
                  placeholder="Result"
                  readOnly
                  data-testid="input-to-value"
                />
                <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none">
                  <span className="text-lg text-muted-foreground font-medium">
                    {category.units.find(u => u.id === toUnit)?.symbol}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Conversion Info */}
          <div className="mt-8 pt-6 border-t border-border/20 text-center">
            <div className="text-lg text-muted-foreground">
              Converting <span className="font-semibold text-foreground">{category.name.toLowerCase()}</span> units with precision accuracy
            </div>
          </div>
        </Card>

        {/* Unit Reference Guide */}
        <Card className="card-hover shadow-soft border border-border/30 rounded-2xl p-8 bg-card/50 backdrop-blur-sm">
          <h3 className="text-2xl font-bold mb-8 text-foreground text-center">
            {category.name} Unit Reference Guide
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {category.units.map((unit) => (
              <div 
                key={unit.id} 
                className="group p-4 bg-background/50 rounded-xl border border-border/30 hover:border-primary/30 transition-all duration-200"
                data-testid={`unit-info-${unit.id}`}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">{unit.symbol}</div>
                  <h4 className="font-semibold text-foreground mb-2">{unit.name}</h4>
                  {unit.factor && (
                    <div className="text-sm text-muted-foreground">
                      Factor: {unit.factor.toExponential ? unit.factor.toExponential(2) : unit.factor}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
