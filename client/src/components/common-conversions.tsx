import React from 'react';
import { commonConversions } from '@/lib/unit-data';
import { TrendingUp, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useLocation } from 'wouter';

export function CommonConversions() {
  const [location, navigate] = useLocation();
  const leftColumnConversions = commonConversions.slice(0, Math.ceil(commonConversions.length / 2));
  const rightColumnConversions = commonConversions.slice(Math.ceil(commonConversions.length / 2));

  const handleConversionClick = (category: string) => {
    navigate(`/converter/${category}`);
  };

  const getCategoryEmoji = (category: string) => {
    const emojis = {
      length: '📏',
      temperature: '🌡️',
      area: '📐',
      volume: '🧪',
      weight: '⚖️',
      time: '⏰'
    };
    return emojis[category as keyof typeof emojis] || '⚡';
  };

  return (
    <section className="mb-16">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Star className="w-6 h-6 text-primary" />
          <h3 className="text-2xl font-bold text-foreground">Common Conversions</h3>
          <TrendingUp className="w-6 h-6 text-primary" />
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Quick access to the most frequently used unit conversions
        </p>
      </div>

      <Card className="card-hover shadow-soft border border-border/30 rounded-2xl p-8 bg-card/30 backdrop-blur-sm">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-1">
            {leftColumnConversions.map((conversion, index) => (
              <button
                key={index}
                onClick={() => handleConversionClick(conversion.category)}
                className="converter-link flex items-center gap-3 text-foreground hover:text-primary py-2 px-3 rounded-lg transition-all duration-200 group w-full text-left"
                data-testid={`link-${conversion.label.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                  {getCategoryEmoji(conversion.category)}
                </span>
                <span className="text-base font-medium">
                  {conversion.label}
                </span>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
              </button>
            ))}
          </div>
          <div className="space-y-1">
            {rightColumnConversions.map((conversion, index) => (
              <button
                key={index}
                onClick={() => handleConversionClick(conversion.category)}
                className="converter-link flex items-center gap-3 text-foreground hover:text-primary py-2 px-3 rounded-lg transition-all duration-200 group w-full text-left"
                data-testid={`link-${conversion.label.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <span className="text-lg group-hover:scale-110 transition-transform duration-200">
                  {getCategoryEmoji(conversion.category)}
                </span>
                <span className="text-base font-medium">
                  {conversion.label}
                </span>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Popular indicator */}
        <div className="mt-6 pt-6 border-t border-border/20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Most Popular Conversions</span>
          </div>
        </div>
      </Card>
    </section>
  );
}
