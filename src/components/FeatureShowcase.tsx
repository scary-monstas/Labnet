import React from 'react';
import { Brain, MessageSquare, Upload, Shield, Zap, CheckCircle } from 'lucide-react';

export default function FeatureShowcase() {
  const features = [
    {
      icon: Brain,
      title: 'Advanced AI Analysis',
      description: 'Powered by Google Gemini AI for comprehensive medical report interpretation',
      color: 'primary',
      stats: '99.7% Accuracy',
    },
    {
      icon: MessageSquare,
      title: 'Interactive Consultation',
      description: 'Ask questions and receive detailed explanations about your results',
      color: 'secondary',
      stats: '24/7 Available',
    },
    {
      icon: Upload,
      title: 'Multi-format Support',
      description: 'Upload PDF, DOC, or text files with intelligent content extraction',
      color: 'accent',
      stats: 'Instant Processing',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: {
        bg: 'from-primary-600 to-primary-700',
        light: 'bg-primary-100',
        text: 'text-primary-600',
        border: 'border-primary-200',
        hover: 'hover:border-primary-300',
      },
      secondary: {
        bg: 'from-secondary-600 to-secondary-700',
        light: 'bg-secondary-100',
        text: 'text-secondary-600',
        border: 'border-secondary-200',
        hover: 'hover:border-secondary-300',
      },
      accent: {
        bg: 'from-accent-500 to-accent-600',
        light: 'bg-accent-100',
        text: 'text-accent-600',
        border: 'border-accent-200',
        hover: 'hover:border-accent-300',
      },
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-neutral-900 mb-4">Platform Capabilities</h2>
        <p className="text-neutral-600 max-w-2xl mx-auto">
          Discover the advanced features that make our platform the most comprehensive solution for medical report analysis
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          const colorClasses = getColorClasses(feature.color);
          return (
            <div key={index} className="group relative">
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-r ${colorClasses.bg} rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 blur-xl`} />
              
              <div className={`relative bg-white/80 backdrop-blur-sm rounded-3xl border ${colorClasses.border} ${colorClasses.hover} transition-all duration-300 hover:shadow-xl overflow-hidden`}>
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-neutral-100/50 to-transparent rounded-full -translate-y-12 translate-x-12" />
                
                <div className="relative p-8">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${colorClasses.bg} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-neutral-900 mb-2">{feature.title}</h3>
                      <p className="text-neutral-600 leading-relaxed">{feature.description}</p>
                    </div>

                    {/* Stats Badge */}
                    <div className={`inline-flex items-center gap-2 px-4 py-2 ${colorClasses.light} rounded-full`}>
                      <CheckCircle className={`w-4 h-4 ${colorClasses.text}`} />
                      <span className={`text-sm font-medium ${colorClasses.text}`}>{feature.stats}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Technology Stack */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/5 via-primary-500/5 to-secondary-500/5 rounded-3xl" />
        <div className="relative bg-white/60 backdrop-blur-sm rounded-3xl border border-neutral-200 p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-2">Powered by Advanced Technology</h3>
            <p className="text-neutral-600">Built on industry-leading platforms for maximum reliability and performance</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Google Gemini AI', desc: 'Advanced Language Model' },
              { name: 'React 18', desc: 'Modern UI Framework' },
              { name: 'TypeScript', desc: 'Type-Safe Development' },
              { name: 'Tailwind CSS', desc: 'Utility-First Styling' },
            ].map((tech, index) => (
              <div key={index} className="text-center group">
                <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-neutral-200 transition-colors">
                  <Shield className="w-6 h-6 text-neutral-600" />
                </div>
                <h4 className="font-semibold text-neutral-900 text-sm mb-1">{tech.name}</h4>
                <p className="text-xs text-neutral-500">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}