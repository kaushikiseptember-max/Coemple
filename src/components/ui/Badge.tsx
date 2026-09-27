import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'lavender' | 'success' | 'warning' | 'error' | 'outline' | 'neutral';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}) => {
  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5 rounded tracking-wide font-medium',
    md: 'text-xs px-2 py-0.5 rounded-md font-medium',
  };

  const variantClasses = {
    default:
      'bg-[#F0F0F4] text-[#27272E] dark:bg-[#22222A] dark:text-[#E4E4E9] border border-[#E7E7EB] dark:border-[#27272F]',
    lavender:
      'bg-[#EEEAFE] text-[#5844D1] dark:bg-[rgba(143,124,255,0.14)] dark:text-[#C9C1FF] border border-[#DDD6FE] dark:border-[rgba(143,124,255,0.25)]',
    success:
      'bg-[#EBF7F0] text-[#1E774E] dark:bg-[rgba(45,155,104,0.14)] dark:text-[#4ADE80] border border-[#C6EAD7] dark:border-[rgba(45,155,104,0.25)]',
    warning:
      'bg-[#FEF7EB] text-[#A66E14] dark:bg-[rgba(217,151,39,0.14)] dark:text-[#FBBF24] border border-[#FDE5BD] dark:border-[rgba(217,151,39,0.25)]',
    error:
      'bg-[#FDECEC] text-[#B02837] dark:bg-[rgba(217,75,91,0.14)] dark:text-[#F87171] border border-[#F9C3C8] dark:border-[rgba(217,75,91,0.25)]',
    outline:
      'border border-[#E7E7EB] dark:border-[#27272F] text-[#52525B] dark:text-[#A1A1AA] bg-transparent',
    neutral:
      'bg-[#F7F7F9] text-[#71717A] dark:bg-[#1A1A1F] dark:text-[#A1A1AA] border border-transparent',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 leading-none select-none',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
