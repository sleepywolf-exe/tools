import React from 'react';
import { Button } from '@/components/ui/button';
import { Calculator, Zap, Target, TrendingUp, ArrowRight } from 'lucide-react';

export function HeroSection() {
  const scrollToConverter = () => {
    document.getElementById('express-converter')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Main Heading */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in">
            <div className="relative">
              <Calculator className="w-16 h-16 text-white drop-shadow-2xl animate-float" />
              <div className="absolute inset-0 w-16 h-16 bg-white/30 rounded-full blur-xl animate-pulse-soft"></div>
            </div>
          </div>

          <h1 className="text-6xl lg:text-8xl font-bold text-white mb-8 tracking-tight animate-fade-in leading-tight">
            Unit Converter
            <span className="block text-4xl lg:text-6xl text-white/90 font-light mt-2">
              Professional Edition
            </span>
          </h1>

          <p className="text-xl lg:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Transform any measurement instantly with our professional-grade conversion tool. 
            Lightning-fast, precision-accurate, and trusted by professionals worldwide.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
              <Zap className="w-5 h-5 text-white" />
              <span className="text-white font-medium">Lightning Fast</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
              <Target className="w-5 h-5 text-white" />
              <span className="text-white font-medium">Precision Accurate</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
              <TrendingUp className="w-5 h-5 text-white" />
              <span className="text-white font-medium">80+ Converters</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <Button
              onClick={scrollToConverter}
              size="lg"
              className="h-16 px-8 text-lg font-semibold bg-white text-purple-600 hover:bg-white/90 hover:scale-105 transition-all duration-300 rounded-full shadow-xl group"
              data-testid="cta-start-converting"
            >
              Start Converting Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">80+</div>
              <div className="text-white/70">Converters</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">9</div>
              <div className="text-white/70">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">∞</div>
              <div className="text-white/70">Precision</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}