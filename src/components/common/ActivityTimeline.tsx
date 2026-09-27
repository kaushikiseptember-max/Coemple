import React from 'react';
import { LeadActivity } from '../../types';
import { timeAgo } from '../../lib/utils';
import { Compass, Send, MessageSquare, UserCheck, FileText, CheckCircle2, CircleDot } from 'lucide-react';

interface ActivityTimelineProps {
  activities: LeadActivity[];
}

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({ activities }) => {
  const getActivityIcon = (type: LeadActivity['type']) => {
    switch (type) {
      case 'discovered':
        return <Compass className="w-3.5 h-3.5 text-[#8F7CFF]" />;
      case 'outreach_sent':
        return <Send className="w-3.5 h-3.5 text-[#5475D6]" />;
      case 'reply_received':
        return <MessageSquare className="w-3.5 h-3.5 text-[#D99727]" />;
      case 'ai_analyzed':
        return <Compass className="w-3.5 h-3.5 text-[#8F7CFF]" />;
      case 'human_handoff':
        return <UserCheck className="w-3.5 h-3.5 text-[#2D9B68]" />;
      case 'proposal_generated':
      case 'proposal_opened':
        return <FileText className="w-3.5 h-3.5 text-[#8F7CFF]" />;
      case 'stage_changed':
        return <CheckCircle2 className="w-3.5 h-3.5 text-[#2D9B68]" />;
      default:
        return <CircleDot className="w-3.5 h-3.5 text-[#71717A]" />;
    }
  };

  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-[#E7E7EB] dark:before:bg-[#27272F]">
      {activities.map((activity) => (
        <div key={activity.id} className="relative group">
          <div className="absolute -left-6 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#FFFFFF] dark:bg-[#141417] border border-[#E7E7EB] dark:border-[#27272F] shadow-xs">
            {getActivityIcon(activity.type)}
          </div>
          <div className="flex flex-col space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#0B0B0D] dark:text-[#F7F7F9]">
                {activity.description}
              </span>
              <span className="text-[11px] text-[#8B8B95] dark:text-[#71717A] shrink-0">
                {timeAgo(activity.timestamp)}
              </span>
            </div>
            {activity.author && (
              <span className="text-[11px] text-[#71717A] dark:text-[#A1A1AA]">
                Action by {activity.author}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
