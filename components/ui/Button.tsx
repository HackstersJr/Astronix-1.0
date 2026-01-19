'use client';

import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
        const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#02030A]';

        const variants = {
            primary: 'bg-[#00D9FF] text-[#02030A] hover:bg-[#00C4E6] focus:ring-[#00D9FF] neon-glow',
            secondary: 'bg-[#0A0B12] text-white border border-[#2A2B35] hover:bg-[#0F1018] hover:border-[#3A3B45] focus:ring-[#2A2B35]',
            ghost: 'text-[#A0A0B0] hover:text-white hover:bg-[#0A0B12] focus:ring-[#2A2B35]',
            danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] focus:ring-[#EF4444]'
        };

        const sizes = {
            sm: 'h-8 px-3 text-sm',
            md: 'h-10 px-4 text-sm',
            lg: 'h-12 px-6 text-base'
        };

        return (
            <button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                {...props}
            >
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };
