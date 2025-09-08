import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Search, ArrowRight } from 'lucide-react';

export function SearchConverter() {
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');

  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Search className="w-6 h-6 text-primary" />
          <h3 className="text-2xl font-bold text-foreground">Find the Units to Convert</h3>
        </div>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Search through our extensive database of measurement units
        </p>
      </div>

      <Card className="card-hover shadow-soft border border-border/30 rounded-2xl p-8 bg-card/50 backdrop-blur-sm">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <Label className="block text-lg font-semibold text-foreground">From Unit:</Label>
            <div className="relative">
              <Input
                type="text"
                value={searchFrom}
                onChange={(e) => setSearchFrom(e.target.value)}
                className="input-glow w-full h-14 text-lg pl-12 border-2 border-border/50 rounded-xl bg-background/50 backdrop-blur-sm"
                placeholder="Search units... (e.g., meters, pounds)"
                data-testid="search-from-unit"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            </div>
            {searchFrom && (
              <div className="text-sm text-muted-foreground mt-2 opacity-75">
                🔍 Searching for "{searchFrom}"...
              </div>
            )}
          </div>

          <div className="flex justify-center md:flex-row flex-col items-center">
            <ArrowRight className="w-8 h-8 text-primary animate-pulse-soft md:rotate-0 rotate-90" />
          </div>

          <div className="space-y-3">
            <Label className="block text-lg font-semibold text-foreground">To Unit:</Label>
            <div className="relative">
              <Input
                type="text"
                value={searchTo}
                onChange={(e) => setSearchTo(e.target.value)}
                className="input-glow w-full h-14 text-lg pl-12 border-2 border-border/50 rounded-xl bg-background/50 backdrop-blur-sm"
                placeholder="Search units... (e.g., feet, kilograms)"
                data-testid="search-to-unit"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            </div>
            {searchTo && (
              <div className="text-sm text-muted-foreground mt-2 opacity-75">
                🔍 Searching for "{searchTo}"...
              </div>
            )}
          </div>
        </div>

        {/* Search Tips */}
        <div className="mt-8 pt-6 border-t border-border/20">
          <div className="grid md:grid-cols-3 gap-4 text-sm text-muted-foreground">
            <div className="text-center">
              <span className="font-medium">💡 Quick tip:</span> Try searching for "meter" or "pound"
            </div>
            <div className="text-center">
              <span className="font-medium">🎯 Pro tip:</span> Use abbreviations like "kg" or "ft"
            </div>
            <div className="text-center">
              <span className="font-medium">⚡ Fast search:</span> Type partial names to find units
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
