import Link from 'next/link';
import { Badge } from '@/components/ui';
import { Event } from '@/types';
import { formatCurrency, formatTeamSize, formatTime } from '@/lib/utils';

interface EventCardProps {
    event: Event;
}

export function EventCard({ event }: EventCardProps) {
    return (
        <Link href={`/events/${event.id}`}>
            <div className="group bg-[#0A0B12] border border-[#1A1B25] rounded-xl p-5 transition-all duration-200 hover:bg-[#0F1018] hover:border-[#2A2B35] cursor-pointer h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                    <Badge variant="category" category={event.category}>
                        {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </Badge>
                    <span className="text-xs text-[#606070]">Day {event.day}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white group-hover:text-[#00D9FF] transition-colors mb-2">
                    {event.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#606070] line-clamp-2 mb-4">
                    {event.description}
                </p>

                {/* Meta Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-[#A0A0B0]">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="truncate">{formatTime(event.startTime)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#A0A0B0]">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="truncate">{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#A0A0B0]">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span className="truncate">{formatTeamSize(event.teamSize.min, event.teamSize.max)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#00D9FF] font-medium">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{formatCurrency(event.fee)}</span>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-[#1A1B25]">
                    <div className="flex items-center gap-1">
                        <div className="w-24 h-1.5 bg-[#1A1B25] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#00D9FF] rounded-full"
                                style={{ width: `${(event.currentParticipants / event.maxParticipants) * 100}%` }}
                            />
                        </div>
                        <span className="text-xs text-[#606070]">
                            {event.currentParticipants}/{event.maxParticipants}
                        </span>
                    </div>
                    {event.registrationOpen ? (
                        <Badge variant="success">Open</Badge>
                    ) : (
                        <Badge variant="danger">Closed</Badge>
                    )}
                </div>
            </div>
        </Link>
    );
}
