import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { AIInsight } from '../../types';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, TrendingUp, Compass, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AIInsightCardProps {
  insight: AIInsight;
  onActionClick?: () => void;
}

export const AIInsightCard: React.FC<AIInsightCardProps> = ({ insight, onActionClick }) => {
  const navigate = useNavigate();

  const getIcon = () => {
    switch (insight.type) {
      case 'opportunity':
        return <Compass className="w-4 h-4 text-[#8F7CFF]" />;
      case 'risk':
        return <AlertCircle className="w-4 h-4 text-[#D99727]" />;
      case 'performance':
        return <TrendingUp className="w-4 h-4 text-[#2D9B68]" />;
      case 'recommendation':
      default:
        return <Compass className="w-4 h-4 text-[#8F7CFF]" />;
    }
  };

  const getSeverityBadge = () => {
    switch (insight.severity) {
      case 'high':
        return 'border-[#F9C3C8] bg-[#FDECEC] text-[#B02837] dark:bg-[rgba(217,75,91,0.15)] dark:text-[#F87171] dark:border-[rgba(217,75,91,0.3)]';
      case 'medium':
        return 'border-[#FDE5BD] bg-[#FEF7EB] text-[#A66E14] dark:bg-[rgba(217,151,39,0.15)] dark:text-[#FBBF24] dark:border-[rgba(217,151,39,0.3)]';
      case 'low':
      default:
        return 'border-[#DDD6FE] bg-[#EEEAFE] text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF] dark:border-[rgba(143,124,255,0.3)]';
    }
  };

  const handleAction = () => {
    if (onActionClick) {
      onActionClick();
    } else if (insight.actionRoute) {
      navigate(insight.actionRoute);
    }
  };

  return (
    <Card className="p-4 border-l-[3px] border-l-[#8F7CFF] bg-[#FFFFFF] dark:bg-[#141417] flex flex-col justify-between hover:shadow-card transition-shadow">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded bg-[#F5F3FF] dark:bg-[#201D38]">
              {getIcon()}
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
              AI {insight.type}
            </span>
          </div>
          <span className={cn('text-[10px] px-1.5 py-0.5 rounded font-semibold uppercase tracking-wider border', getSeverityBadge())}>
            {insight.severity} priority
          </span>
        </div>

        <h4 className="mt-2.5 text-sm font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] leading-snug">
          {insight.title}
        </h4>

        <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
          {insight.description}
        </p>
      </div>

      {insight.actionLabel && (
        <div className="mt-3 pt-3 border-t border-[#E7E7EB]/60 dark:border-[#27272F]/60 flex justify-end">
          <Button
            size="xs"
            variant="outline"
            onClick={handleAction}
            className="hover:border-[#8F7CFF] hover:text-[#6F5CE7] dark:hover:text-[#C9C1FF]"
            rightIcon={<ArrowRight className="w-3 h-3" />}
          >
            {insight.actionLabel}
          </Button>
        </div>
      )}
    </Card>
  );
};
