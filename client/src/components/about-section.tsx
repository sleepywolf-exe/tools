import React from 'react';
import { Card } from '@/components/ui/card';
import { Globe, History, Target, Zap, Users, Shield } from 'lucide-react';

export function AboutSection() {
  const features = [
    {
      icon: Globe,
      title: 'Global Standards',
      description: 'Supporting SI (International System of Units) and traditional measurement systems used worldwide'
    },
    {
      icon: History,
      title: 'Rich Heritage',
      description: 'Understanding the historical context of various unit systems developed across different cultures'
    },
    {
      icon: Target,
      title: 'Precision Focus',
      description: 'Delivering accurate conversions with scientific precision for professional and educational use'
    },
    {
      icon: Zap,
      title: 'Lightning Speed',
      description: 'Real-time conversions with instant results as you type, powered by modern web technology'
    },
    {
      icon: Users,
      title: 'User Friendly',
      description: 'Intuitive interface designed for students, professionals, and anyone needing quick conversions'
    },
    {
      icon: Shield,
      title: 'Reliable Results',
      description: 'Thoroughly tested conversion algorithms ensuring consistency and accuracy across all measurements'
    }
  ];

  return (
    <section id="about" className="mb-20">
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Globe className="w-8 h-8 text-primary animate-pulse-soft" />
          <h2 className="text-4xl font-bold text-foreground">About Unit Conversion</h2>
        </div>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
          Understanding the science and history behind measurement systems
        </p>
      </div>

      {/* Main Content Card */}
      <Card className="card-hover shadow-strong border border-border/30 rounded-3xl p-12 mb-12 bg-gradient-secondary">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                A unit is a measurement of a quantity that is defined or adopted by tradition or law. 
                Other quantities can be expressed as a multiple of the unit.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                In human history, various unit systems were developed and used in different regions and cultures. 
                Currently, the global standard of measurement is the International System of Units (SI), 
                which is a modern form of the metric system.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Although SI is intended for global use, it has not been fully adopted, and some other 
                systems of measurement are still used in parts of the world.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-lg">
              <h3 className="font-bold text-lg text-foreground mb-2">Our Mission</h3>
              <p className="text-muted-foreground">
                To provide a convenient means to convert between the various units of measurement 
                within different systems, as well as to provide a basic understanding of the systems 
                currently in use, and how they interact.
              </p>
            </div>
            
            <div className="bg-card border border-border/30 p-6 rounded-lg">
              <h3 className="font-bold text-lg text-foreground mb-2">Why Choose Us?</h3>
              <p className="text-muted-foreground">
                Professional-grade accuracy, lightning-fast performance, and comprehensive coverage 
                of measurement systems make us the trusted choice for conversions.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card 
            key={index}
            className="card-hover p-6 border border-border/30 rounded-2xl bg-card/80 backdrop-blur-sm animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
            data-testid={`feature-${feature.title.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg text-foreground">{feature.title}</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}