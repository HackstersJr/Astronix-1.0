'use client';

import { useState, useMemo } from 'react';
import { mockEvents } from '@/data/mock/events';
import { EventCard, EventFilters } from '@/components/events';

export default function EventsPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedDay, setSelectedDay] = useState('all');

    const filteredEvents = useMemo(() => {
        return mockEvents.filter(event => {
            const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
            const matchesDay = selectedDay === 'all' || event.day === parseInt(selectedDay);
            return matchesCategory && matchesDay;
        });
    }, [selectedCategory, selectedDay]);

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">All Events</h1>
                    <p className="text-[#A0A0B0]">
                        Discover and register for events across all categories
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-8">
                    <EventFilters
                        selectedCategory={selectedCategory}
                        selectedDay={selectedDay}
                        onCategoryChange={setSelectedCategory}
                        onDayChange={setSelectedDay}
                    />
                </div>

                {/* Results Count */}
                <div className="mb-6">
                    <p className="text-sm text-[#606070]">
                        Showing {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
                    </p>
                </div>

                {/* Events Grid */}
                {filteredEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredEvents.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <div className="text-4xl mb-4">🔍</div>
                        <h3 className="text-lg font-semibold text-white mb-2">No events found</h3>
                        <p className="text-[#606070]">
                            Try adjusting your filters to find more events
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
