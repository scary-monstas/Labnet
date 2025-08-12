import React from 'react';
import { Target, Users, Shield, Zap } from 'lucide-react';

export default function MissionCard() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative bg-gradient-to-br from-white via-neutral-50 to-secondary-50 rounded-3xl border border-neutral-200 shadow-xl overflow-hidden">
        {/* Header Section */}
        <div className="relative px-8 pt-8 pb-6">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-full -translate-y-16 translate-x-16" />
          <div className="relative">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-neutral-900">Our Mission</h2>
                <p className="text-neutral-600">Democratizing healthcare understanding</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="px-8 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vision Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 hover:border-primary-300 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                  <Users className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">Accessibility First</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  Making complex medical information understandable for everyone, regardless of their medical background or education level.
                </p>
              </div>
            </div>

            {/* Security Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-neutral-200 hover:border-secondary-300 transition-all duration-300 hover:shadow-lg">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary-200 transition-colors">
                  <Shield className="w-6 h-6 text-secondary-600" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">Privacy Protected</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  Your health data remains completely private. We process information locally without storing any personal medical records.
                </p>
              </div>
            </div>
          </div>

          {/* Main Mission Statement */}
          <div className="mt-8 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-secondary-500/5 to-accent-500/5 rounded-2xl" />
            <div className="relative bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">Empowering Health Literacy</h3>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    We believe that understanding your health should not require a medical degree. Our platform bridges the gap between complex laboratory results and clear, actionable insights that empower you to make informed decisions about your health.
                  </p>
                  <p className="text-neutral-600 text-sm">
                    Built with cutting-edge AI technology, our system provides professional-grade analysis while maintaining the highest standards of accuracy and reliability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}