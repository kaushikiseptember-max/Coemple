import React from 'react';
import { Card } from '../ui/Card';
import { Sparkline } from './Sparkline';
import { cn } from '../../lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  changePercentage?: number;
  periodLabel?: string;
  sparklineData?: number[];
  onClick?: () => void;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  changePercentage,
  periodLabel = 'vs previous period',
  sparklineData,
  onClick,
  className,
}) => {
  const isPositive = changePercentage !== undefined && changePercentage >= 0;

  return (
    <Card
      hoverable={!!onClick}
      onClick={onClick}
      className={cn('p-4 flex flex-col justify-between', className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] tracking-tight">{label}</span>
        {sparklineData && (
          <Sparkline
            data={sparklineData}
            color={isPositive ? '#8F7CFF' : '#71717A'}
            width={64}
            height={20}
          />
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div className="text-2xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
          {value}
        </div>
      </div>

      {changePercentage !== undefined && (
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              'inline-flex items-center font-semibold mono-num',
              isPositive ? 'text-[#2D9B68] dark:text-[#4ADE80]' : 'text-[#D94B5B] dark:text-[#F87171]'
            )}
          >
            {isPositive ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
            {isPositive ? '+' : ''}
            {changePercentage}%
          </span>
          <span className="text-[11px] text-[#8B8B95] dark:text-[#71717A] truncate">{periodLabel}</span>
        </div>
      )}
    </Card>
  );
};
