import React from 'react';
import { Calculator, Github, Twitter, Mail, ExternalLink, Heart, Star } from 'lucide-react';

export function Footer() {
  const quickLinks = [
    'Length Converter', 'Temperature Converter', 'Weight Converter', 'Volume Converter',
    'Area Converter', 'Time Converter', 'Speed Converter', 'Energy Converter'
  ];

  const categories = [
    'Common Converters', 'Engineering', 'Heat & Thermal', 'Fluids',
    'Electricity', 'Light & Optics', 'Magnetism', 'Radiology'
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
      <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Top Section */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Calculator className="w-12 h-12 text-white animate-pulse-soft" />
                <div className="absolute inset-0 w-12 h-12 bg-white/20 rounded-full blur-lg animate-pulse-soft"></div>
              </div>
              <div>
                <h3 className="text-2xl font-bold">UnitConverter</h3>
                <div className="text-sm text-white/70">Professional Edition</div>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed">
              The world's most comprehensive unit conversion platform, trusted by professionals 
              and students worldwide for accurate, lightning-fast measurements.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200" data-testid="social-github">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200" data-testid="social-twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200" data-testid="social-email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Popular Converters</h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200 group"
                  data-testid={`footer-link-${link.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <span>{link}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Categories</h4>
            <div className="space-y-3">
              {categories.map((category, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200 group"
                  data-testid={`footer-category-${category.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <span>{category}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Stats & Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Platform Stats</h4>
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-white">80+</div>
                <div className="text-white/70 text-sm">Conversion Tools</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-white">9</div>
                <div className="text-white/70 text-sm">Categories</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl font-bold text-white">∞</div>
                <div className="text-white/70 text-sm">Precision</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-white/80">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>for professionals worldwide</span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1 text-white/80">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>Premium Quality</span>
              </div>
              <div className="text-white/60 text-sm">
                © 2024 UnitConverter Professional Edition. All rights reserved.
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 animate-pulse-soft"></div>
      </div>
    </footer>
  );
}