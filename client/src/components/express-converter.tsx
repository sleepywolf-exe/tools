import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { unitCategories } from '@/lib/unit-data';
import { convertUnits, formatResult } from '@/lib/conversions';
import { ArrowLeftRight, Zap } from 'lucide-react';

export function ExpressConverter() {
  const [activeCategory, setActiveCategory] = useState('length');
  const [fromUnit, setFromUnit] = useState('meter');
  const [toUnit, setToUnit] = useState('foot');
  const [fromValue, setFromValue] = useState<string>('1');
  const [toValue, setToValue] = useState<string>('');
  const [isConverting, setIsConverting] = useState(false);

  const currentCategory = unitCategories.find(cat => cat.id === activeCategory);

  useEffect(() => {
    if (currentCategory) {
      setFromUnit(currentCategory.units[0]?.id || '');
      setToUnit(currentCategory.units[1]?.id || currentCategory.units[0]?.id || '');
    }
  }, [activeCategory, currentCategory]);

  useEffect(() => {
    if (fromValue && fromUnit && toUnit && currentCategory) {
      setIsConverting(true);
      try {
        const numValue = parseFloat(fromValue) || 0;
        const result = convertUnits(numValue, fromUnit, toUnit, activeCategory);
        setTimeout(() => {
          setToValue(formatResult(result));
          setIsConverting(false);
        }, 100);
      } catch (error) {
        setToValue('Error');
        setIsConverting(false);
      }
    }
  }, [fromValue, fromUnit, toUnit, activeCategory, currentCategory]);

  const handleSwapUnits = () => {
    const tempUnit = fromUnit;
    const tempValue = fromValue;
    setFromUnit(toUnit);
    setToUnit(tempUnit);
    setFromValue(toValue);
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const getCategoryIcon = (categoryId: string) => {
    const icons = {
      length: '📏',
      temperature: '🌡️',
      area: '📐',
      volume: '🧪',
      weight: '⚖️',
      time: '⏰'
    };
    return icons[categoryId as keyof typeof icons] || '⚡';
  };

  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Zap className="w-8 h-8 text-primary animate-pulse-soft" />
          <h2 className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
            Unit Converter Express
          </h2>
          <Zap className="w-8 h-8 text-primary animate-pulse-soft" />
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Lightning-fast conversions with real-time results across 6 measurement categories
        </p>
      </div>
      
      {/* Quick Categories */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {unitCategories.map((category) => (
          <Button
            key={category.id}
            onClick={() => handleCategoryChange(category.id)}
            variant={activeCategory === category.id ? "default" : "secondary"}
            className={`category-button px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300 ${
              activeCategory === category.id 
                ? 'gradient-primary text-white shadow-lg scale-105 border-0' 
                : 'bg-secondary hover:bg-secondary/80 border border-border/50'
            }`}
            data-testid={`category-${category.id}`}
          >
            <span className="mr-2">{getCategoryIcon(category.id)}</span>
            {category.name}
          </Button>
        ))}
      </div>

      {/* Converter Interface */}
      <Card className="card-hover shadow-strong border border-border/30 rounded-2xl p-8 bg-card/80 backdrop-blur-sm">
        <div className="grid lg:grid-cols-3 gap-8 items-end">
          <div className="space-y-4">
            <Label className="block text-lg font-semibold mb-3 text-foreground">From:</Label>
            <Select value={fromUnit} onValueChange={setFromUnit}>
              <SelectTrigger className="w-full h-14 text-lg border-2 border-border/50 rounded-xl hover:border-primary/50 transition-colors" data-testid="select-from-unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-2 border-border/50">
                {currentCategory?.units.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id} className="text-base py-3">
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
                className="input-glow w-full h-14 text-lg border-2 border-border/50 rounded-xl bg-background/50 backdrop-blur-sm"
                placeholder="Enter value"
                data-testid="input-from-value"
              />
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                <span className="text-sm text-muted-foreground">
                  {currentCategory?.units.find(u => u.id === fromUnit)?.symbol}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center items-center">
            <Button
              onClick={handleSwapUnits}
              variant="outline"
              size="icon"
              className="h-16 w-16 rounded-full border-2 border-primary/20 bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-white hover:scale-110 transition-all duration-300 shadow-lg"
              data-testid="button-swap-units"
            >
              <ArrowLeftRight className="h-6 w-6" />
            </Button>
          </div>
          
          <div className="space-y-4">
            <Label className="block text-lg font-semibold mb-3 text-foreground">To:</Label>
            <Select value={toUnit} onValueChange={setToUnit}>
              <SelectTrigger className="w-full h-14 text-lg border-2 border-border/50 rounded-xl hover:border-primary/50 transition-colors" data-testid="select-to-unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-2 border-border/50">
                {currentCategory?.units.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id} className="text-base py-3">
                    {unit.name} ({unit.symbol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="relative">
              <Input
                type="text"
                value={isConverting ? 'Converting...' : toValue}
                className={`w-full h-14 text-lg border-2 border-border/50 rounded-xl ${
                  isConverting 
                    ? 'bg-primary/10 animate-pulse-soft' 
                    : 'bg-gradient-secondary'
                } font-semibold text-foreground`}
                placeholder="Result"
                readOnly
                data-testid="input-to-value"
              />
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                <span className="text-sm text-muted-foreground">
                  {currentCategory?.units.find(u => u.id === toUnit)?.symbol}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Conversion Info */}
        <div className="mt-6 pt-6 border-t border-border/20">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Converting {currentCategory?.name.toLowerCase()} units
            </span>
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4" />
              Real-time conversion
            </span>
          </div>
        </div>
      </Card>
    </section>
  );
}
