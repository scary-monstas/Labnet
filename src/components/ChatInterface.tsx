import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, User, Bot, Zap } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface ChatInterfaceProps {
  onSendMessage: (message: string) => Promise<string>;
  isLoading: boolean;
}

export default function ChatInterface({ onSendMessage, isLoading }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Welcome to the interactive consultation system. I'm here to help you understand your laboratory results and answer any questions you may have about your health metrics. Please feel free to ask about specific values, ranges, or medical terminology.",
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    try {
      const response = await onSendMessage(input.trim());
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "oops! something went wrong on my end 😅 maybe try asking again? i promise i'm usually more helpful than this!",
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-neutral-50 to-accent-50 rounded-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-accent-500/10 to-primary-500/10 rounded-full -translate-y-16 -translate-x-16" />
      
      <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl border border-neutral-200 shadow-xl flex flex-col h-[600px] hover:shadow-2xl transition-all duration-500">
      <div className="flex items-center gap-4 p-6 border-b border-neutral-200 bg-gradient-to-r from-accent-50 to-primary-50">
        <div className="w-16 h-16 bg-gradient-to-br from-accent-600 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
          <MessageCircle className="w-8 h-8 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-neutral-900">Interactive Consultation</h3>
          <p className="text-neutral-600">Ask questions about your laboratory results</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full border border-neutral-200">
          <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-neutral-700">AI Assistant Active</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'} group`}
          >
            <div className={`flex gap-4 max-w-[90%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                message.sender === 'user' 
                  ? 'bg-gradient-to-br from-primary-600 to-secondary-600' 
                  : 'bg-gradient-to-br from-accent-600 to-primary-600'
              }`}>
                {message.sender === 'user' ? (
                  <User className="w-6 h-6 text-white" />
                ) : (
                  <Bot className="w-6 h-6 text-white" />
                )}
              </div>
              <div className={`rounded-2xl px-6 py-4 shadow-sm hover:shadow-md transition-shadow duration-200 ${
                message.sender === 'user'
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white'
                  : 'bg-white/90 text-neutral-800 border border-neutral-200'
              }`}>
                {message.sender === 'ai' ? (
                  <div className="prose prose-base max-w-none">
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => (
                          <p className="text-neutral-800 mb-3 last:mb-0 leading-relaxed">{children}</p>
                        ),
                        strong: ({ children }) => (
                          <strong className="font-bold text-neutral-900 bg-accent-100 px-1 rounded">{children}</strong>
                        ),
                        code: ({ children }) => (
                          <code className="bg-accent-100 text-accent-800 px-2 py-1 rounded-lg text-sm font-mono border border-accent-200">
                            {children}
                          </code>
                        ),
                        ul: ({ children }) => (
                          <ul className="space-y-1 mb-3">{children}</ul>
                        ),
                        li: ({ children }) => (
                          <li className="flex items-start gap-2 text-neutral-800">
                            <div className="w-1.5 h-1.5 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{children}</span>
                          </li>
                        ),
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="font-medium leading-relaxed">{message.content}</p>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 justify-start">
            <div className="flex gap-4 max-w-[85%]">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-600 to-primary-600 flex items-center justify-center shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="bg-white/90 border border-neutral-200 rounded-2xl px-6 py-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-accent-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-secondary-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                  <span className="text-sm font-medium text-neutral-700">Processing your question...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-6 border-t border-neutral-200 bg-gradient-to-r from-neutral-50 to-accent-50">
        <div className="flex gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your results, e.g., 'What does elevated cholesterol indicate?'"
            className="flex-1 px-6 py-4 border border-neutral-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white/90 placeholder-neutral-500 font-medium shadow-sm"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-8 py-4 bg-gradient-to-r from-accent-600 to-primary-600 text-white rounded-2xl hover:from-accent-700 hover:to-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 font-semibold flex items-center gap-3 shadow-lg hover:shadow-xl"
          >
            <Send className="w-6 h-6" />
            <span className="hidden sm:inline">send</span>
          </button>
        </div>
        <p className="text-xs text-neutral-500 mt-3 text-center">
          This AI assistant provides educational information only. Always consult with healthcare professionals for medical advice.
        </p>
      </form>
      </div>
    </div>
  );
}