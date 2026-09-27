import React from 'react';
import { Badge } from '../ui/Badge';
import { LeadStage } from '../../types';

interface StatusBadgeProps {
  stage?: LeadStage | string;
  status?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ stage, status, size = 'md' }) => {
  const current = (stage || status || '').toLowerCase();

  switch (current) {
    case 'discovered':
      return (
        <Badge variant="outline" size={size} className="text-[#52525B] dark:text-[#A1A1AA] border-[#D5D5DC] dark:border-[#3F3F4E]">
          Discovered
        </Badge>
      );
    case 'contacted':
      return (
        <Badge variant="default" size={size} className="bg-[#F0F0F4] text-[#3F3F46] dark:bg-[#22222A] dark:text-[#D4D4D8]">
          Contacted
        </Badge>
      );
    case 'replied':
      return (
        <Badge variant="warning" size={size}>
          Replied
        </Badge>
      );
    case 'qualified':
      return (
        <Badge variant="lavender" size={size} className="font-semibold">
          Qualified
        </Badge>
      );
    case 'proposal':
    case 'proposal sent':
      return (
        <Badge variant="lavender" size={size}>
          Proposal Sent
        </Badge>
      );
    case 'won':
    case 'accepted':
    case 'active':
    case 'hired':
      return (
        <Badge variant="success" size={size}>
          {current === 'won' ? 'Won' : current === 'accepted' ? 'Accepted' : current === 'hired' ? 'Hired' : 'Active'}
        </Badge>
      );
    case 'lost':
    case 'rejected':
    case 'closed':
      return (
        <Badge variant="error" size={size}>
          {current === 'lost' ? 'Lost' : current === 'rejected' ? 'Rejected' : 'Closed'}
        </Badge>
      );
    case 'shortlisted':
      return (
        <Badge variant="lavender" size={size}>
          Shortlisted
        </Badge>
      );
    case 'draft':
      return (
        <Badge variant="outline" size={size}>
          Draft
        </Badge>
      );
    case 'opened':
      return (
        <Badge variant="warning" size={size}>
          Opened
        </Badge>
      );
    default:
      return (
        <Badge variant="default" size={size}>
          {stage || status}
        </Badge>
      );
  }
};
