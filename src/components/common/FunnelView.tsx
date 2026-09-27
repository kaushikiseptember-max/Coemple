import React from 'react';
import { cn } from '../../lib/utils';
import { ChevronRight } from 'lucide-react';

export interface FunnelStage {
  label: string;
  count: number;
  rate?: string;
  stageId: string;
}

interface FunnelViewProps {
  stages: FunnelStage[];
  onStageClick?: (stageId: string) => void;
  activeStageId?: string;
}

export const FunnelView: React.FC<FunnelViewProps> = ({
  stages,
  onStageClick,
  activeStageId,
}) => {
  const maxCount = Math.max(...stages.map((s) => s.count), 1);

  return (
    <div className="w-full space-y-2">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {stages.map((stage, idx) => {
          const isActive = activeStageId === stage.stageId;
          const pct = Math.max(12, Math.round((stage.count / maxCount) * 100));

          return (
            <div
              key={stage.stageId}
              onClick={() => onStageClick?.(stage.stageId)}
              className={cn(
                'group relative flex flex-col justify-between p-3.5 rounded-lg border transition-all duration-150 select-none cursor-pointer',
                isActive
                  ? 'border-[#8F7CFF] bg-[#EEEAFE]/50 dark:bg-[rgba(143,124,255,0.12)] ring-1 ring-[#8F7CFF]'
                  : 'border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#141417] hover:border-[#DDD6FE] dark:hover:border-[#3F3F4E] hover:shadow-subtle'
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#71717A] dark:text-[#A1A1AA] uppercase tracking-wider">
                  {stage.label}
                </span>
                {idx < stages.length - 1 && (
                  <ChevronRight className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-[#8F7CFF] transition-colors hidden lg:block" />
                )}
              </div>

              <div className="mt-2.5">
                <div className="text-xl font-bold tracking-tight text-[#0B0B0D] dark:text-[#F7F7F9] mono-num">
                  {new Intl.NumberFormat('en-IN').format(stage.count)}
                </div>

                {stage.rate && (
                  <div className="mt-0.5 text-[11px] text-[#8B8B95] dark:text-[#71717A]">
                    {stage.rate}
                  </div>
                )}
              </div>

              {/* Visual relative bar */}
              <div className="mt-3 w-full bg-[#F0F0F4] dark:bg-[#22222A] h-1.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#8F7CFF] rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
