'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Badge, Button } from '@/components/ui';
import { mockEvents } from '@/data/mock/events';
import { formatTime } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { mockRegistrations } from '@/data/mock/registrations';

const days = [
    { id: 1, label: 'Day 1', date: 'March 15, 2024' },
    { id: 2, label: 'Day 2', date: 'March 16, 2024' },
    { id: 3, label: 'Day 3', date: 'March 17, 2024' }
];

export default function SchedulePage() {
    const [selectedDay, setSelectedDay] = useState(1);
    const { user } = useAuth();

    // Get user's registered events
    const userRegistrations = mockRegistrations.filter(r => r.userId === 'user-1');
    const registeredEventIds = userRegistrations.map(r => r.eventId);

    // Get events for selected day, sorted by start time
    const dayEvents = mockEvents
        .filter(e => e.day === selectedDay)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));

    // Group events by time
    const groupedEvents = dayEvents.reduce((acc, event) => {
        const time = event.startTime;
        if (!acc[time]) {
            acc[time] = [];
        }
        acc[time].push(event);
        return acc;
    }, {} as Record<string, typeof dayEvents>);

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Schedule</h1>
                    <p className="text-[#A0A0B0]">Plan your fest experience</p>
                </div>

                {/* Day Tabs */}
                <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                    {days.map((day) => (
                        <button
                            key={day.id}
                            onClick={() => setSelectedDay(day.id)}
                            className={cn(
                                'flex-shrink-0 px-6 py-3 rounded-lg font-medium transition-all duration-200',
                                selectedDay === day.id
                                    ? 'bg-[#00D9FF] text-[#02030A]'
                                    : 'bg-[#0A0B12] text-[#A0A0B0] border border-[#1A1B25] hover:bg-[#0F1018] hover:text-white'
                            )}
                        >
                            <div className="text-sm font-semibold">{day.label}</div>
                            <div className={cn(
                                'text-xs mt-0.5',
                                selectedDay === day.id ? 'text-[#02030A]/70' : 'text-[#606070]'
                            )}>
                                {day.date}
                            </div>
                        </button>
                    ))}
                </div>

                {/* Schedule Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-16 top-0 bottom-0 w-px bg-[#1A1B25] hidden sm:block" />

                    <div className="space-y-6">
                        {Object.entries(groupedEvents).map(([time, events]) => (
                            <div key={time} className="flex gap-4 sm:gap-8">
                                {/* Time */}
                                <div className="w-16 flex-shrink-0 text-right">
                                    <span className="text-[#00D9FF] font-mono font-medium text-sm">
                                        {formatTime(time)}
                                    </span>
                                </div>

                                {/* Events */}
                                <div className="flex-1 space-y-3">
                                    {events.map((event) => {
                                        const isRegistered = registeredEventIds.includes(event.id);

                                        return (
                                            <Link key={event.id} href={`/events/${event.id}`}>
                                                <div className={cn(
                                                    'p-4 rounded-lg border transition-all duration-200 cursor-pointer',
                                                    isRegistered
                                                        ? 'bg-[#00D9FF]/10 border-[#00D9FF]/30 hover:bg-[#00D9FF]/20'
                                                        : 'bg-[#0A0B12] border-[#1A1B25] hover:bg-[#0F1018] hover:border-[#2A2B35]'
                                                )}>
                                                    <div className="flex items-start justify-between gap-4">
                                                        <div className="flex-1">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <h3 className="font-semibold text-white">{event.name}</h3>
                                                                {isRegistered && (
                                                                    <Badge variant="success">Registered</Badge>
                                                                )}
                                                            </div>
                                                            <div className="flex flex-wrap items-center gap-3 text-sm">
                                                                <span className="text-[#A0A0B0]">{event.venue}</span>
                                                                <span className="text-[#606070]">•</span>
                                                                <span className="text-[#606070]">
                                                                    {formatTime(event.startTime)} - {formatTime(event.endTime)}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <Badge variant="category" category={event.category}>
                                                            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Legend */}
                <div className="mt-8 p-4 bg-[#0A0B12] border border-[#1A1B25] rounded-lg">
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-[#00D9FF]/30 border border-[#00D9FF]/50" />
                            <span className="text-[#A0A0B0]">Your registered events</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded bg-[#0A0B12] border border-[#1A1B25]" />
                            <span className="text-[#A0A0B0]">Other events</span>
                        </div>
                    </div>
                </div>

                {/* Back to Dashboard */}
                {user && (
                    <div className="mt-6 text-center">
                        <Link href="/dashboard">
                            <Button variant="ghost">← Back to Dashboard</Button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
