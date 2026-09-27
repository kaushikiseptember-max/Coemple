import React from 'react';
import { cn } from '../../lib/utils';

interface ScoreBadgeProps {
  score: number;
  label?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({
  score,
  label,
  showIcon = false,
  size = 'md',
  className,
}) => {
  const isHigh = score >= 90;
  const isMedium = score >= 75 && score < 90;

  const sizeClasses = {
    sm: 'text-[11px] px-1.5 py-0.5 gap-1',
    md: 'text-xs px-2 py-0.5 gap-1.5',
    lg: 'text-sm px-2.5 py-1 gap-1.5 font-semibold',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md font-medium mono-num border transition-colors select-none',
        isHigh
          ? 'bg-[#EEEAFE] text-[#6F5CE7] dark:bg-[rgba(143,124,255,0.15)] dark:text-[#C9C1FF] border-[#DDD6FE] dark:border-[rgba(143,124,255,0.3)]'
          : isMedium
          ? 'bg-[#F0F0F4] text-[#3F3F46] dark:bg-[#22222A] dark:text-[#D4D4D8] border-[#E7E7EB] dark:border-[#27272F]'
          : 'bg-[#F7F7F9] text-[#71717A] dark:bg-[#1A1A1F] dark:text-[#A1A1AA] border-[#E7E7EB] dark:border-[#27272F]',
        sizeClasses[size],
        className
      )}
    >
      <span className="font-semibold">{score}</span>
      {label && <span className="text-[10px] uppercase tracking-wider font-semibold opacity-80">{label}</span>}
    </span>
  );
};
