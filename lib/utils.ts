import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

export function formatTime(time: string): string {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
}

export function formatCurrency(amount: number): string {
    return amount === 0 ? 'Free' : `₹${amount.toLocaleString('en-IN')}`;
}

export function formatTeamSize(min: number, max: number): string {
    if (min === max) {
        return min === 1 ? 'Solo' : `${min} members`;
    }
    return `${min}-${max} members`;
}

export function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
        technical: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        cultural: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
        sports: 'bg-green-500/20 text-green-400 border-green-500/30',
        workshop: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
        gaming: 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
}

export function getDayLabel(day: number): string {
    return `Day ${day}`;
}
