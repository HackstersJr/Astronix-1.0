'use client';

import { cn } from '@/lib/utils';

interface EventFiltersProps {
    selectedCategory: string;
    selectedDay: string;
    onCategoryChange: (category: string) => void;
    onDayChange: (day: string) => void;
}

const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'technical', label: 'Technical' },
    { id: 'cultural', label: 'Cultural' },
    { id: 'sports', label: 'Sports' },
    { id: 'gaming', label: 'Gaming' },
    { id: 'workshop', label: 'Workshops' }
];

const days = [
    { id: 'all', label: 'All Days' },
    { id: '1', label: 'Day 1' },
    { id: '2', label: 'Day 2' },
    { id: '3', label: 'Day 3' }
];

export function EventFilters({
    selectedCategory,
    selectedDay,
    onCategoryChange,
    onDayChange
}: EventFiltersProps) {
    return (
        <div className="flex flex-col sm:flex-row gap-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => onCategoryChange(cat.id)}
                        className={cn(
                            'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                            selectedCategory === cat.id
                                ? 'bg-[#00D9FF] text-[#02030A]'
                                : 'bg-[#0A0B12] text-[#A0A0B0] border border-[#1A1B25] hover:bg-[#0F1018] hover:text-white'
                        )}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Day Filter */}
            <div className="flex gap-2 sm:ml-auto">
                {days.map((day) => (
                    <button
                        key={day.id}
                        onClick={() => onDayChange(day.id)}
                        className={cn(
                            'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                            selectedDay === day.id
                                ? 'bg-[#8B5CF6] text-white'
                                : 'bg-[#0A0B12] text-[#A0A0B0] border border-[#1A1B25] hover:bg-[#0F1018] hover:text-white'
                        )}
                    >
                        {day.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
