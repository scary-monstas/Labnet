import React, { useState } from 'react';
import { Microscope, Shield, Zap, Github, Activity, Users } from 'lucide-react';
import FileUpload from './components/FileUpload';
import AnalysisCard from './components/AnalysisCard';
import ChatInterface from './components/ChatInterface';
import StatsCards from './components/StatsCards';
import MissionCard from './components/MissionCard';
import FeatureShowcase from './components/FeatureShowcase';
import { geminiService } from './services/geminiService';

function App() {
  const [currentFile, setCurrentFile] = useState<File | null>(null);
  const [reportContent, setReportContent] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [stats, setStats] = useState({
    reportsAnalyzed: 0,
    chatMessages: 0,
    avgAnalysisTime: '0s',
  });

  const handleFileSelect = async (file: File, content: string) => {
    setCurrentFile(file);
    setReportContent(content);
    setIsAnalyzing(true);

    const startTime = Date.now();
    
    try {
      const analysisResult = await geminiService.analyzeLabReport(content);
      setAnalysis(analysisResult);
      setStats(prev => ({
        ...prev,
        reportsAnalyzed: prev.reportsAnalyzed + 1,
        avgAnalysisTime: `${Math.round((Date.now() - startTime) / 1000)}s`,
      }));
    } catch (error) {
      console.error('Analysis error:', error);
      setAnalysis('Oops! Something went wrong. Maybe try again? 🤔');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleChatMessage = async (message: string): Promise<string> => {
    setIsChatLoading(true);
    setStats(prev => ({
      ...prev,
      chatMessages: prev.chatMessages + 1,
    }));

    try {
      const response = await geminiService.chatAboutReport(message, reportContent);
      return response;
    } catch (error) {
      throw error;
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50 to-secondary-50">
      {/* Quirky Header */}
      <header className="border-b border-neutral-200 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Microscope className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-neutral-900 tracking-tight">
                  Lab<span className="text-primary-600">Analyzer</span><span className="text-accent-500">Pro</span>
                </h1>
                <p className="text-sm text-neutral-600 font-medium">Advanced Medical Report Analysis Platform</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-neutral-600 bg-white/90 px-4 py-2 rounded-full border border-neutral-200">
                <Activity className="w-4 h-4 text-primary-500" />
                <span>Powered by Gemini AI</span>
              </div>
              <a href="#" className="text-neutral-600 hover:text-primary-600 transition-colors p-2 hover:bg-neutral-100 rounded-xl">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-20 relative">
          {/* Floating Elements */}
          <div className="absolute top-0 left-1/4 w-24 h-24 bg-primary-200 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-10 right-1/4 w-20 h-20 bg-accent-200 rounded-full opacity-30 animate-pulse-slow"></div>
          <div className="absolute -top-5 left-1/2 w-16 h-16 bg-secondary-200 rounded-full opacity-25 animate-bounce-slow"></div>
          
          <div className="relative z-10">
            <h2 className="text-6xl font-bold text-neutral-900 mb-8 leading-tight">
              Advanced Laboratory<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-600">
                Report Analysis
              </span>
            </h2>
            <p className="text-xl text-neutral-700 max-w-3xl mx-auto leading-relaxed mb-8">
              Transform complex medical data into clear, actionable insights with our AI-powered analysis platform. 
              Get professional-grade interpretations of your laboratory results instantly.
            </p>
            <div className="flex items-center justify-center gap-8 text-sm text-neutral-600">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary-500" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent-500" />
                <span>Instant Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-secondary-500" />
                <span>Trusted by Healthcare Professionals</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fun Stats */}
        <div className="mb-16">
          <StatsCards 
            reportsAnalyzed={stats.reportsAnalyzed}
            chatMessages={stats.chatMessages}
            avgAnalysisTime={stats.avgAnalysisTime}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-8">
            <FileUpload onFileSelect={handleFileSelect} />
            <AnalysisCard 
              analysis={analysis}
              isLoading={isAnalyzing}
              fileName={currentFile?.name}
            />
          </div>

          <div className="space-y-8">
            <ChatInterface 
              onSendMessage={handleChatMessage}
              isLoading={isChatLoading}
            />
          </div>
        </div>

        {/* Mission Section */}
        <div className="mb-20">
          <MissionCard />
        </div>

        {/* Feature Showcase */}
        <div className="mb-20">
          <FeatureShowcase />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-neutral-200 mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-neutral-700 mb-3 font-medium text-lg">
              Professional Medical Analysis Platform
            </p>
            <p className="text-sm text-neutral-600 mb-4">
              This platform provides educational information only. Always consult qualified healthcare professionals for medical advice and treatment decisions.
            </p>
            <div className="flex items-center justify-center gap-6 text-xs text-neutral-500">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                Version 2.0.0
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-secondary-400 rounded-full"></div>
                Enterprise Ready
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
                24/7 Support
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;