import { cn } from '@/lib/utils';
import { HTMLAttributes, forwardRef } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'category';
    category?: string;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className, variant = 'default', category, children, ...props }, ref) => {
        const variants = {
            default: 'bg-[#1A1B25] text-[#A0A0B0] border-[#2A2B35]',
            success: 'bg-green-500/20 text-green-400 border-green-500/30',
            warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
            danger: 'bg-red-500/20 text-red-400 border-red-500/30',
            info: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
            category: getCategoryStyles(category)
        };

        return (
            <span
                ref={ref}
                className={cn(
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                    variants[variant],
                    className
                )}
                {...props}
            >
                {children}
            </span>
        );
    }
);

Badge.displayName = 'Badge';

function getCategoryStyles(category?: string): string {
    const styles: Record<string, string> = {
        technical: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        cultural: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
        sports: 'bg-green-500/20 text-green-400 border-green-500/30',
        workshop: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        gaming: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return styles[category || ''] || 'bg-[#1A1B25] text-[#A0A0B0] border-[#2A2B35]';
}

export { Badge };
export type { BadgeProps };
