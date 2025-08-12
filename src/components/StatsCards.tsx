import React from 'react';
import { FileText, MessageSquare, Clock, TrendingUp, Zap, Activity } from 'lucide-react';

interface StatsCardsProps {
  reportsAnalyzed: number;
  chatMessages: number;
  avgAnalysisTime: string;
}

export default function StatsCards({ reportsAnalyzed, chatMessages, avgAnalysisTime }: StatsCardsProps) {
  const stats = [
    {
      icon: FileText,
      label: 'Reports Analyzed',
      value: reportsAnalyzed.toString(),
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
      borderColor: 'border-primary-200',
      gradient: 'from-primary-500 to-primary-600',
    },
    {
      icon: MessageSquare,
      label: 'Consultations',
      value: chatMessages.toString(),
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100',
      borderColor: 'border-secondary-200',
      gradient: 'from-secondary-500 to-secondary-600',
    },
    {
      icon: Clock,
      label: 'Average Processing Time',
      value: avgAnalysisTime,
      color: 'text-accent-600',
      bgColor: 'bg-accent-100',
      borderColor: 'border-accent-200',
      gradient: 'from-accent-500 to-accent-600',
    },
    {
      icon: Activity,
      label: 'System Uptime',
      value: '99.9%',
      color: 'text-neutral-600',
      bgColor: 'bg-neutral-100',
      borderColor: 'border-neutral-200',
      gradient: 'from-neutral-500 to-neutral-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="group relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-500 blur-xl`} />
          
          <div className={`relative bg-white/80 backdrop-blur-sm rounded-2xl border ${stat.borderColor} p-6 hover:bg-white/90 transition-all duration-300 hover:shadow-xl hover:border-opacity-60`}>
            {/* Decorative Corner */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-neutral-100/30 to-transparent rounded-full -translate-y-8 translate-x-8" />
            
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <div className="w-8 h-8 bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-neutral-600" />
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-neutral-600 uppercase tracking-wide">{stat.label}</p>
                <p className="text-3xl font-bold text-neutral-900">{stat.value}</p>
              </div>
              
              {/* Progress Indicator */}
              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-1 bg-neutral-200 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full transition-all duration-1000 group-hover:w-full`} style={{width: '75%'}} />
                </div>
                <Zap className={`w-3 h-3 ${stat.color} opacity-60`} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}