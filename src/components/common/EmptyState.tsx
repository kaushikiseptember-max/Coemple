import React from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}) => {
  return (
    <Card className={`p-10 flex flex-col items-center text-center justify-center border-dashed ${className || ''}`}>
      <div className="p-3 rounded-full bg-[#F5F3FF] dark:bg-[#201D38] text-[#8F7CFF] mb-3">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-[#0B0B0D] dark:text-[#F7F7F9] mb-1">
        {title}
      </h3>
      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] max-w-sm mb-4 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button size="sm" variant="lavender" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Card>
  );
};
