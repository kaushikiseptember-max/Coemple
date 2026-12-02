import React, { useState, useRef, useEffect } from 'react';
import { useAppStore } from '../../stores/useAppStore';
import { generateAssistantReply } from '../../services/aiChatService';
import {
  Bot,
  X,
  Send,
  Sparkles,
  ChevronDown,
  Minimize2,
  Maximize2,
  RefreshCw,
  User,
  Zap,
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface ChatEntry {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const DEFAULT_PROMPTS = [
  'How do I qualify incoming leads faster?',
  'Draft an outline for an e-commerce proposal',
  'What are the best follow-up triggers for high-intent prospects?',
  'Summarize key metrics for our sales pipeline',
];

export const AIChatbotWidget: React.FC = () => {
  const { leads, proposals, discoveryOpportunities, currentUser } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello ${currentUser.name.split(' ')[0]}! I'm your **CoEmple AI Assistant**, powered by **Gemini**. How can I help you accelerate sales, evaluate leads, or prepare proposals today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    const userEntry: ChatEntry = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userEntry]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const workspaceContext = `
- Active Leads Count: ${leads.length} (${leads.filter((l) => l.intent === 'high').length} high intent)
- Active Proposals: ${proposals.length} (Total Pipeline Value: ₹${proposals.reduce((acc, p) => acc + p.totalAmount, 0).toLocaleString('en-IN')})
- Discovered Opportunities: ${discoveryOpportunities.length}
- Current User: ${currentUser.name} (${currentUser.role})
`;

      const history = [...messages, userEntry].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const reply = await generateAssistantReply(history, workspaceContext);

      const aiEntry: ChatEntry = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiEntry]);
    } catch (err: any) {
      const errorEntry: ChatEntry = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ ${err?.message || 'Sorry, I encountered an issue contacting Gemini. Please verify your connection.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorEntry]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content: `Chat cleared. Ask me anything about your pipeline, leads, or proposals!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-tr from-[#6F5CE7] to-[#8F7CFF] text-white shadow-xl shadow-[#8F7CFF]/30 hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-[#8F7CFF] focus:ring-offset-2"
          aria-label="Open CoEmple AI Chatbot"
        >
          <Bot className="h-6 w-6 transition-transform group-hover:scale-110" />
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2D9B68] opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#2D9B68] border-2 border-white dark:border-[#0B0B0D]" />
          </span>
          <span className="sr-only">Open AI Chatbot</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={cn(
            'flex flex-col rounded-2xl border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] shadow-2xl transition-all duration-200 overflow-hidden',
            isMinimized
              ? 'h-14 w-80'
              : 'h-[540px] w-96 max-w-[calc(100vw-2.5rem)]'
          )}
        >
          {/* Header */}
          <div className="flex h-14 items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] px-4 bg-gradient-to-r from-[#EEEAFE] to-transparent dark:from-[rgba(143,124,255,0.12)] dark:to-transparent">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#6F5CE7] to-[#8F7CFF] text-white shadow-xs">
                <Bot className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    CoEmple AI Chatbot
                  </span>
                  <span className="rounded-full bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.2)] px-1.5 py-0.2 text-[9px] font-semibold text-[#6F5CE7] dark:text-[#C9C1FF]">
                    Gemini
                  </span>
                </div>
                <span className="text-[10px] text-[#2D9B68] flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2D9B68] inline-block animate-pulse" />
                  Online & Active
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-[#71717A] dark:text-[#A1A1AA]">
              {!isMinimized && (
                <button
                  type="button"
                  onClick={clearChat}
                  title="Clear conversation"
                  className="rounded p-1 hover:bg-[#F0F0F4] dark:hover:bg-[#22222A] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9] transition-colors"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsMinimized(!isMinimized)}
                title={isMinimized ? 'Expand' : 'Minimize'}
                className="rounded p-1 hover:bg-[#F0F0F4] dark:hover:bg-[#22222A] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9] transition-colors"
              >
                {isMinimized ? <Maximize2 className="h-3.5 w-3.5" /> : <Minimize2 className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chatbot"
                className="rounded p-1 hover:bg-[#F0F0F4] dark:hover:bg-[#22222A] hover:text-[#0B0B0D] dark:hover:text-[#F7F7F9] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body (only when not minimized) */}
          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs bg-[#F7F7F9]/40 dark:bg-[#0B0B0D]/30">
                {messages.map((m) => {
                  const isUser = m.role === 'user';
                  return (
                    <div
                      key={m.id}
                      className={cn(
                        'flex flex-col space-y-1 max-w-[88%]',
                        isUser ? 'ml-auto items-end' : 'mr-auto items-start'
                      )}
                    >
                      <div className="flex items-center gap-1 text-[10px] text-[#8B8B95] dark:text-[#71717A] px-1">
                        {isUser ? <User className="h-2.5 w-2.5" /> : <Sparkles className="h-2.5 w-2.5 text-[#8F7CFF]" />}
                        <span>{isUser ? 'You' : 'Gemini AI'}</span>
                        <span>•</span>
                        <span>{m.timestamp}</span>
                      </div>

                      <div
                        className={cn(
                          'rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap shadow-xs',
                          isUser
                            ? 'bg-[#8F7CFF] text-white rounded-br-xs'
                            : 'bg-[#FFFFFF] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-[#0B0B0D] dark:text-[#F7F7F9] rounded-bl-xs'
                        )}
                      >
                        {m.content}
                      </div>
                    </div>
                  );
                })}

                {isLoading && (
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-[#EEEAFE]/50 dark:bg-[rgba(143,124,255,0.1)] text-[#6F5CE7] dark:text-[#C9C1FF] text-xs">
                    <Sparkles className="h-3.5 w-3.5 animate-spin" />
                    <span>Gemini is thinking...</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompts (shown if few messages) */}
              {messages.length <= 3 && !isLoading && (
                <div className="border-t border-[#E7E7EB]/70 dark:border-[#27272F]/70 p-2 bg-[#FFFFFF] dark:bg-[#141417]">
                  <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-[#8B8B95] dark:text-[#71717A] mb-1.5 flex items-center gap-1">
                    <Zap className="h-3 w-3 text-[#8F7CFF]" />
                    Suggested queries
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {DEFAULT_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSend(prompt)}
                        className="rounded-md border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] px-2 py-1 text-[11px] text-left text-[#52525B] dark:text-[#D4D4D8] hover:border-[#8F7CFF] hover:text-[#6F5CE7] dark:hover:text-[#C9C1FF] transition-all"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Box */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2 border-t border-[#E7E7EB] dark:border-[#27272F] p-2.5 bg-[#FFFFFF] dark:bg-[#141417]"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Gemini anything..."
                  disabled={isLoading}
                  className="flex-1 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] px-3 py-2 text-xs text-[#0B0B0D] dark:text-[#F7F7F9] placeholder:text-[#8B8B95] focus:outline-none focus:ring-1 focus:ring-[#8F7CFF]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8F7CFF] text-white hover:bg-[#7D67FA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
};
