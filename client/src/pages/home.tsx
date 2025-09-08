import React from 'react';
import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { ExpressConverter } from '@/components/express-converter';
import { TabbedCategories } from '@/components/tabbed-categories';
import { AboutSection } from '@/components/about-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Header with Logo and Menu */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      <main className="container mx-auto px-4 py-16 max-w-7xl">
        {/* Converter Shortcuts */}
        <div id="express-converter" className="animate-slide-up">
          <ExpressConverter />
        </div>

        {/* Multiple Tabs for Categories */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <TabbedCategories />
        </div>

        {/* About Section */}
        <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <AboutSection />
        </div>
      </main>

      {/* Stunning Footer */}
      <Footer />
    </div>
  );
}
