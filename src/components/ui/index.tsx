import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

// Button Component
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.98]';

  const variants = {
    primary:
      'bg-wasl-pink-500 hover:bg-wasl-pink-600 text-white shadow-md hover:shadow-glow focus:ring-wasl-pink-400 border border-transparent',
    secondary:
      'bg-wasl-navy-800 text-white hover:bg-wasl-navy-700 dark:bg-wasl-navy-700 dark:hover:bg-wasl-navy-600 focus:ring-wasl-navy-500 border border-wasl-navy-700/50',
    outline:
      'bg-white/80 dark:bg-wasl-navy-900/60 backdrop-blur-md text-wasl-navy-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-wasl-navy-800 focus:ring-wasl-pink-400',
    ghost:
      'bg-transparent text-wasl-navy-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/5 focus:ring-gray-400',
    danger:
      'bg-red-600 hover:bg-red-700 text-white shadow-md focus:ring-red-400 border border-transparent',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

// Card Component
export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-gray-200/80 dark:border-white/10 bg-white/80 dark:bg-wasl-navy-900/80 backdrop-blur-xl shadow-card dark:shadow-card-dark transition-all duration-300',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// Badge Component
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'pink' | 'navy' | 'lavender' | 'sage' | 'coral' | 'gold' | 'danger' | 'warning' | 'success';
}

export function Badge({
  className,
  variant = 'pink',
  children,
  ...props
}: BadgeProps) {
  const variants = {
    pink: 'bg-wasl-pink-50 dark:bg-wasl-pink-900/30 text-wasl-pink-700 dark:text-wasl-pink-300 border-wasl-pink-200 dark:border-wasl-pink-800/40',
    navy: 'bg-wasl-navy-100 dark:bg-wasl-navy-800 text-wasl-navy-800 dark:text-wasl-navy-100 border-wasl-navy-200 dark:border-wasl-navy-700',
    lavender: 'bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/40',
    sage: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/40',
    coral: 'bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800/40',
    gold: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/40',
    danger: 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/40',
    warning: 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800/40',
    success: 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800/40',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

// ApiKeyNotice Component (Honest configuration state)
interface ApiKeyNoticeProps {
  apiName: string;
  envVarName: string;
  message?: string;
  onRetry?: () => void;
}

export function ApiKeyNotice({ apiName, envVarName, message, onRetry }: ApiKeyNoticeProps) {
  return (
    <div className="p-6 rounded-2xl border border-amber-200 dark:border-amber-800/40 bg-amber-50/70 dark:bg-amber-950/20 text-amber-900 dark:text-amber-200">
      <div className="flex items-start gap-4">
        <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-base mb-1">
            {apiName} Key Configuration Required
          </h4>
          <p className="text-sm opacity-90 mb-3">
            {message || `This feature requires a live API connection. WASL does not use mock data or fake place listings.`}
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-100/80 dark:bg-amber-900/60 font-mono text-xs text-amber-950 dark:text-amber-200 mb-4">
            <code>{envVarName}=your_api_key_here</code>
          </div>
          {onRetry && (
            <div>
              <Button size="sm" variant="outline" onClick={onRetry}>
                Retry Connection
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
