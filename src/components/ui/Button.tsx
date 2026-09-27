import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'lavender';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      xs: 'h-7 px-2.5 text-xs rounded-sm gap-1.5 font-medium',
      sm: 'h-8 px-3 text-xs rounded gap-1.5 font-medium',
      md: 'h-9 px-4 text-sm rounded gap-2 font-medium',
      lg: 'h-10 px-5 text-sm rounded-md gap-2 font-semibold',
    };

    const variantClasses = {
      primary:
        'bg-[#0B0B0D] text-white hover:bg-[#1E1E24] active:bg-[#000000] dark:bg-[#F7F7F9] dark:text-[#0B0B0D] dark:hover:bg-[#E5E5EA] border border-transparent shadow-subtle',
      secondary:
        'bg-[#F0F0F4] text-[#0B0B0D] hover:bg-[#E4E4E9] dark:bg-[#22222A] dark:text-[#F7F7F9] dark:hover:bg-[#2C2C36] border border-transparent',
      outline:
        'border border-[#E7E7EB] dark:border-[#27272F] bg-transparent text-[#0B0B0D] dark:text-[#F7F7F9] hover:bg-[#F7F7F9] dark:hover:bg-[#1A1A1F]',
      ghost:
        'bg-transparent text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0B0B0D] dark:hover:text-[#FFFFFF] hover:bg-[#F0F0F4] dark:hover:bg-[#1A1A1F]',
      danger:
        'bg-[#D94B5B] text-white hover:bg-[#C23C4B] active:bg-[#A8303E] shadow-subtle',
      lavender:
        'bg-[#8F7CFF] text-white hover:bg-[#7D68FC] active:bg-[#6F5CE7] dark:bg-[#8F7CFF] dark:hover:bg-[#7D68FC] shadow-subtle',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-150 select-none focus-ring disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        {...props}
      >
        {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : leftIcon}
        {children}
        {!isLoading && rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
