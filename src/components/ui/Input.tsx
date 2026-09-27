import React from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, leftIcon, rightIcon, error, disabled, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A] dark:text-[#A1A1AA] pointer-events-none flex items-center">
            {leftIcon}
          </div>
        )}
        <input
          type={type}
          disabled={disabled}
          className={cn(
            'flex h-9 w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-1.5 text-sm text-[#0B0B0D] dark:text-[#F7F7F9] placeholder:text-[#8B8B95] dark:placeholder:text-[#71717A] transition-all duration-150 focus-ring disabled:cursor-not-allowed disabled:opacity-50',
            leftIcon && 'pl-9',
            rightIcon && 'pr-9',
            error && 'border-[#D94B5B] focus-visible:ring-[#D94B5B]',
            className
          )}
          ref={ref}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] dark:text-[#A1A1AA] flex items-center">
            {rightIcon}
          </div>
        )}
        {error && <p className="mt-1 text-xs text-[#D94B5B] font-medium">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <textarea
          className={cn(
            'flex min-h-[80px] w-full rounded border border-[#E7E7EB] dark:border-[#27272F] bg-[#FFFFFF] dark:bg-[#1A1A1F] px-3 py-2 text-sm text-[#0B0B0D] dark:text-[#F7F7F9] placeholder:text-[#8B8B95] dark:placeholder:text-[#71717A] transition-all duration-150 focus-ring disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-[#D94B5B]',
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-[#D94B5B] font-medium">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';
