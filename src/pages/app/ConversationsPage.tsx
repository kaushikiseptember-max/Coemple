import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../stores/useAppStore';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ScoreBadge } from '../../components/common/ScoreBadge';
import { timeAgo, formatTime } from '../../lib/utils';
import {
  MessageSquare,
  Send,
  UserCheck,
  FileText,
  PauseCircle,
  PlayCircle,
  Flame,
  CheckCircle2,
  Phone,
  Mail,
  ArrowRight,
  Shield,
  Bot,
  User,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const ConversationsPage: React.FC = () => {
  const { conversationId } = useParams<{ conversationId?: string }>();
  const navigate = useNavigate();
  const {
    conversations,
    leads,
    sendMessage,
    takeOverConversation,
    toggleAIForConversation,
    createProposalForLead,
  } = useAppStore();

  const activeConvId = conversationId || (conversations[0] ? conversations[0].id : 'conv-01');
  const currentConv = conversations.find((c) => c.id === activeConvId) || conversations[0];
  const relatedLead = leads.find((l) => l.id === currentConv?.leadId);

  const [messageInput, setMessageInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !currentConv) return;
    sendMessage(currentConv.id, messageInput, 'human');
    setMessageInput('');
  };

  const handleTakeover = () => {
    if (currentConv) {
      takeOverConversation(currentConv.id);
    }
  };

  const handleGenerateProposal = () => {
    if (relatedLead) {
      const newProp = createProposalForLead(relatedLead.id, {
        title: `E-Commerce Storefront for ${currentConv.companyName}`,
        totalAmount: 75000,
      });
      navigate(`/app/proposals/${newProp.id}`);
    } else {
      navigate('/app/proposals');
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] pb-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9]">
            AI Sales Conversation Hub
          </h1>
          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Automated prospect outreach, requirement qualification and human handoff monitoring
          </p>
        </div>
      </div>

      {/* 3-Column Layout */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-4 min-h-0">
        {/* Left Column: Conversation List (3 cols) */}
        <Card className="md:col-span-1 lg:col-span-3 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-[#E7E7EB] dark:border-[#27272F] text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
            Active Threads ({conversations.length})
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-[#E7E7EB]/60 dark:divide-[#27272F]/60">
            {conversations.map((conv) => {
              const isSelected = conv.id === currentConv?.id;
              const lastMsg = conv.messages[conv.messages.length - 1];

              return (
                <div
                  key={conv.id}
                  onClick={() => navigate(`/app/conversations/${conv.id}`)}
                  className={cn(
                    'p-3.5 space-y-1.5 cursor-pointer transition-colors text-left',
                    isSelected
                      ? 'bg-[#EEEAFE]/50 dark:bg-[rgba(143,124,255,0.12)] border-l-2 border-l-[#8F7CFF]'
                      : 'hover:bg-[#F0F0F4]/50 dark:hover:bg-[#1A1A1F]/50'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0B0B0D] dark:text-[#F7F7F9] truncate">
                      {conv.leadName}
                    </span>
                    <span className="text-[10px] text-[#8B8B95] dark:text-[#71717A] shrink-0">
                      {timeAgo(conv.lastMessageAt)}
                    </span>
                  </div>

                  <div className="text-[11px] font-medium text-[#71717A] dark:text-[#A1A1AA]">
                    {conv.companyName}
                  </div>

                  {lastMsg && (
                    <p className="text-xs text-[#52525B] dark:text-[#D4D4D8] line-clamp-1">
                      {lastMsg.text}
                    </p>
                  )}

                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="text-[10px] uppercase font-semibold px-1.5 py-0.2 rounded bg-[#F0F0F4] dark:bg-[#22222A] text-[#71717A] dark:text-[#A1A1AA]">
                      {conv.channel}
                    </span>
                    {conv.handoffRequired && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#FDECEC] text-[#B02837] dark:bg-[rgba(217,75,91,0.15)] dark:text-[#F87171]">
                        Handoff Alert
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Center Column: Thread & Controls (6 cols) */}
        <Card className="md:col-span-3 lg:col-span-6 flex flex-col overflow-hidden">
          {/* Thread Header */}
          <div className="p-3.5 border-b border-[#E7E7EB] dark:border-[#27272F] flex items-center justify-between bg-[#FFFFFF] dark:bg-[#141417]">
            <div className="flex items-center gap-2.5">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-[#0B0B0D] dark:text-[#F7F7F9]">
                    {currentConv?.leadName}
                  </h3>
                  <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    ({currentConv?.companyName})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[#8B8B95] dark:text-[#71717A] mt-0.5">
                  <span className="flex items-center gap-1">
                    <div className={cn('h-1.5 w-1.5 rounded-full', currentConv?.aiActive ? 'bg-[#2D9B68]' : 'bg-[#8F7CFF]')} />
                    {currentConv?.aiActive ? 'AI Agent Active' : 'Human Control Mode'}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {currentConv?.aiActive ? (
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => toggleAIForConversation(currentConv.id, false)}
                  leftIcon={<PauseCircle className="w-3.5 h-3.5" />}
                >
                  Pause AI
                </Button>
              ) : (
                <Button
                  size="xs"
                  variant="outline"
                  onClick={() => toggleAIForConversation(currentConv.id, true)}
                  leftIcon={<PlayCircle className="w-3.5 h-3.5" />}
                >
                  Resume AI
                </Button>
              )}

              <Button
                size="xs"
                variant="lavender"
                onClick={handleGenerateProposal}
                leftIcon={<FileText className="w-3.5 h-3.5" />}
              >
                Generate Proposal
              </Button>
            </div>
          </div>

          {/* SIGNATURE HUMAN HANDOFF BANNER */}
          {currentConv?.handoffRequired && (
            <div className="border-b border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)] bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.12)] p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 animate-in fade-in">
              <div className="flex items-start gap-2.5">
                <Flame className="w-4 h-4 text-[#8F7CFF] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-[#6F5CE7] dark:text-[#C9C1FF]">
                    High-Intent Lead Detected (92/100)
                  </div>
                  <p className="text-[11px] text-[#52525B] dark:text-[#D4D4D8]">
                    Prospect confirmed ₹60k–₹80k budget, 30-day timeline, and requested a tailored formal proposal.
                  </p>
                </div>
              </div>

              <Button
                size="xs"
                variant="lavender"
                onClick={handleTakeover}
                className="shrink-0"
              >
                Take Over Conversation
              </Button>
            </div>
          )}

          {/* Message Thread Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F7F7F9]/50 dark:bg-[#0B0B0D]/30">
            {currentConv?.messages.map((msg) => {
              const isAi = msg.sender === 'ai';
              const isHuman = msg.sender === 'human';
              const isProspect = msg.sender === 'prospect';

              return (
                <div
                  key={msg.id}
                  className={cn(
                    'flex flex-col max-w-[85%] space-y-1',
                    isProspect ? 'mr-auto items-start' : 'ml-auto items-end'
                  )}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-[#8B8B95] dark:text-[#71717A] px-1">
                    {isAi && <Bot className="w-3 h-3 text-[#8F7CFF]" />}
                    {isHuman && <User className="w-3 h-3 text-[#2D9B68]" />}
                    <span className="font-semibold">{msg.senderName}</span>
                    <span>•</span>
                    <span>{formatTime(msg.timestamp)}</span>
                  </div>

                  <div
                    className={cn(
                      'p-3 rounded-lg text-xs leading-relaxed shadow-xs',
                      isProspect
                        ? 'bg-[#FFFFFF] dark:bg-[#1A1A1F] border border-[#E7E7EB] dark:border-[#27272F] text-[#0B0B0D] dark:text-[#F7F7F9]'
                        : isAi
                        ? 'bg-[#EEEAFE] dark:bg-[rgba(143,124,255,0.18)] text-[#0B0B0D] dark:text-[#F7F7F9] border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)]'
                        : 'bg-[#0B0B0D] text-white dark:bg-[#F7F7F9] dark:text-[#0B0B0D]'
                    )}
                  >
                    {msg.text}
                  </div>

                  {msg.intentDetected && (
                    <div className="text-[10px] font-semibold text-[#8F7CFF] bg-[#EEEAFE]/60 dark:bg-[rgba(143,124,255,0.1)] px-2 py-0.5 rounded border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.2)]">
                      AI Tag: {msg.intentDetected}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Message Input Box */}
          <form
            onSubmit={handleSend}
            className="p-3 border-t border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] flex items-center gap-2"
          >
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Reply to prospect directly as human sales rep..."
              className="flex-1 h-9 px-3 rounded-lg border border-[#E7E7EB] dark:border-[#27272F] bg-[#F7F7F9] dark:bg-[#1A1A1F] text-xs text-[#0B0B0D] dark:text-[#F7F7F9] focus-ring"
            />
            <Button
              type="submit"
              size="sm"
              variant="lavender"
              disabled={!messageInput.trim()}
              rightIcon={<Send className="w-3.5 h-3.5" />}
            >
              Send
            </Button>
          </form>
        </Card>

        {/* Right Column: AI Context & Lead Dossier (3 cols) */}
        <Card className="md:col-span-4 lg:col-span-3 p-4 space-y-4 overflow-y-auto">
          <div className="flex items-center justify-between border-b border-[#E7E7EB] dark:border-[#27272F] pb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
              AI Lead Context
            </h3>
            <ScoreBadge score={relatedLead?.score || 92} size="sm" />
          </div>

          {currentConv?.requirementSummary && (
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#8F7CFF] uppercase">Identified Need:</span>
                <p className="font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {currentConv.requirementSummary.need}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#8F7CFF] uppercase">Stated Budget:</span>
                <p className="font-bold text-[#8F7CFF] mono-num">
                  {currentConv.requirementSummary.budget}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#8F7CFF] uppercase">Timeline:</span>
                <p className="font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {currentConv.requirementSummary.timeline}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#8F7CFF] uppercase">Authority:</span>
                <p className="font-medium text-[#0B0B0D] dark:text-[#F7F7F9]">
                  {currentConv.requirementSummary.decisionMaker}
                </p>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-[#E7E7EB] dark:border-[#27272F] space-y-2">
            <Link to={relatedLead ? `/app/leads/${relatedLead.id}` : '/app/leads'}>
              <Button size="xs" variant="outline" className="w-full" rightIcon={<ArrowRight className="w-3 h-3" />}>
                View Full Lead Profile
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
