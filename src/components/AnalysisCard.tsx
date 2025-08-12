import React from 'react';
import { Brain, Clock, CheckCircle, Zap, Activity } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface AnalysisCardProps {
  analysis: string;
  isLoading: boolean;
  fileName?: string;
}

export default function AnalysisCard({ analysis, isLoading, fileName }: AnalysisCardProps) {
  if (!analysis && !isLoading) return null;

  return (
    <div className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-neutral-50 to-secondary-50 rounded-3xl" />
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-full -translate-y-20 translate-x-20" />
      
      <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl border border-neutral-200 shadow-xl p-8 hover:shadow-2xl transition-all duration-500">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-secondary-600 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
          {isLoading ? (
            <Clock className="w-8 h-8 text-white animate-spin" />
          ) : (
            <Brain className="w-8 h-8 text-white" />
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-neutral-900">
            {isLoading ? 'Processing Analysis...' : 'Analysis Complete'}
          </h3>
          {fileName && (
            <p className="text-neutral-600 text-sm">
              <span className="font-medium">Document:</span> {fileName}
            </p>
          )}
        </div>
        {isLoading ? (
          <Activity className="w-6 h-6 text-secondary-500 animate-pulse" />
        ) : analysis ? (
          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-primary-600" />
          </div>
        ) : null}
      </div>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-6">
          <div className="flex items-center gap-3 p-6 bg-gradient-to-r from-secondary-50 to-primary-50 rounded-2xl border border-secondary-200">
            <Zap className="w-6 h-6 text-secondary-600 animate-bounce" />
            <div>
              <p className="text-secondary-900 font-semibold">
                Analyzing Document Content
              </p>
              <p className="text-secondary-700 text-sm">
                Processing medical data with advanced AI algorithms
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-gradient-to-r from-secondary-200 via-primary-200 to-secondary-200 rounded-full w-full"></div>
              <div className="h-4 bg-gradient-to-r from-primary-200 via-secondary-200 to-primary-200 rounded-full w-4/5"></div>
              <div className="h-4 bg-gradient-to-r from-secondary-200 via-primary-200 to-secondary-200 rounded-full w-3/5"></div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 rounded-full border border-neutral-200">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-accent-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
              <span className="text-sm font-medium text-neutral-700">Processing medical insights</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-primary-50 via-secondary-50 to-primary-50 rounded-2xl p-6 border border-primary-200">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-primary-600" />
              <span className="font-bold text-primary-900 text-lg">Analysis Successfully Completed</span>
            </div>
            <p className="text-primary-800 leading-relaxed">
              Your laboratory report has been thoroughly analyzed using advanced AI technology. 
              The results below provide comprehensive insights into your health metrics and recommendations.
            </p>
            <div className="mt-4 flex items-center gap-4 text-sm text-primary-700">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                AI-Powered Analysis
              </span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-secondary-500 rounded-full"></div>
                Medical Grade Accuracy
              </span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
                Instant Results
              </span>
            </div>
          </div>
          
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-neutral-200 shadow-inner">
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown
                components={{
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline && match ? (
                      <div className="bg-neutral-900 rounded-xl p-4 my-4">
                        <code className="text-neutral-100 text-sm font-mono" {...props}>
                          {String(children).replace(/\n$/, '')}
                        </code>
                      </div>
                    ) : (
                      <code className="bg-secondary-100 text-secondary-800 px-2 py-1 rounded-lg text-sm font-mono border border-secondary-200" {...props}>
                        {children}
                      </code>
                    );
                  },
                  h1: ({ children }) => (
                    <h1 className="text-3xl font-bold text-neutral-900 mb-6 flex items-center gap-3 border-b border-neutral-200 pb-4">
                      <Zap className="w-8 h-8 text-accent-500" />
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl font-bold text-neutral-900 mb-4 mt-8 flex items-center gap-2">
                      <div className="w-2 h-8 bg-gradient-to-b from-primary-500 to-secondary-500 rounded-full"></div>
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold text-neutral-800 mb-3 mt-6">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-neutral-700 mb-4 leading-relaxed text-base">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="space-y-3 mb-6">{children}</ul>
                  ),
                  li: ({ children }) => (
                    <li className="flex items-start gap-3 text-neutral-700">
                      <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="leading-relaxed">{children}</span>
                    </li>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-bold text-neutral-900 bg-accent-100 px-2 py-1 rounded-md border border-accent-200">{children}</strong>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-primary-500 bg-primary-50 pl-6 py-4 my-6 rounded-r-lg">
                      <div className="text-primary-900">{children}</div>
                    </blockquote>
                  ),
                }}
              >
                {analysis}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}