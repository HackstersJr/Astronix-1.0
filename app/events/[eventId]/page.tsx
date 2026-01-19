'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button, Badge } from '@/components/ui';
import { EventTabs } from '@/components/events';
import { getEventById } from '@/data/mock/events';
import { formatCurrency, formatTeamSize, formatTime } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

interface EventDetailPageProps {
    params: Promise<{ eventId: string }>;
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
    const { eventId } = use(params);
    const event = getEventById(eventId);
    const { isAuthenticated, user } = useAuth();

    if (!event) {
        notFound();
    }

    const isRegistered = user?.registeredEvents.includes(event.id);

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Breadcrumb */}
                <nav className="mb-6">
                    <div className="flex items-center gap-2 text-sm">
                        <Link href="/events" className="text-[#A0A0B0] hover:text-white transition-colors">
                            Events
                        </Link>
                        <span className="text-[#606070]">/</span>
                        <span className="text-white">{event.name}</span>
                    </div>
                </nav>

                {/* Event Header */}
                <div className="bg-[#0A0B12] border border-[#1A1B25] rounded-xl p-6 mb-6">
                    <div className="flex flex-wrap items-start gap-3 mb-4">
                        <Badge variant="category" category={event.category}>
                            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                        </Badge>
                        <Badge variant="default">Day {event.day}</Badge>
                        {event.registrationOpen ? (
                            <Badge variant="success">Registration Open</Badge>
                        ) : (
                            <Badge variant="danger">Registration Closed</Badge>
                        )}
                    </div>

                    <h1 className="text-3xl font-bold text-white mb-4">{event.name}</h1>

                    {/* Event Meta */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                        <div>
                            <div className="text-sm text-[#606070] mb-1">Date & Time</div>
                            <div className="text-white">
                                {event.date.split('-').reverse().join('/')} • {formatTime(event.startTime)}
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-[#606070] mb-1">Venue</div>
                            <div className="text-white">{event.venue}</div>
                        </div>
                        <div>
                            <div className="text-sm text-[#606070] mb-1">Fee</div>
                            <div className="text-[#00D9FF] font-semibold">{formatCurrency(event.fee)}</div>
                        </div>
                        <div>
                            <div className="text-sm text-[#606070] mb-1">Team Size</div>
                            <div className="text-white">{formatTeamSize(event.teamSize.min, event.teamSize.max)}</div>
                        </div>
                    </div>

                    {/* Registration Progress */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-[#606070]">Registration Progress</span>
                            <span className="text-[#A0A0B0]">
                                {event.currentParticipants} / {event.maxParticipants} spots filled
                            </span>
                        </div>
                        <div className="w-full h-2 bg-[#1A1B25] rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] rounded-full transition-all duration-500"
                                style={{ width: `${(event.currentParticipants / event.maxParticipants) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-3">
                        {isAuthenticated ? (
                            isRegistered ? (
                                <Button variant="secondary" disabled>
                                    ✓ Already Registered
                                </Button>
                            ) : event.registrationOpen ? (
                                <Link href={`/events/${event.id}/register`}>
                                    <Button>Register Now</Button>
                                </Link>
                            ) : (
                                <Button disabled>Registration Closed</Button>
                            )
                        ) : (
                            <Link href="/auth/login">
                                <Button>Login to Register</Button>
                            </Link>
                        )}

                        {isRegistered && (
                            <Link href="/dashboard">
                                <Button variant="ghost">View My Team →</Button>
                            </Link>
                        )}
                    </div>

                    {/* Conflict Warning Placeholder */}
                    {/* TODO: Show if user has time conflict with another registered event */}
                </div>

                {/* Event Tabs */}
                <div className="bg-[#0A0B12] border border-[#1A1B25] rounded-xl p-6">
                    <EventTabs event={event} />
                </div>
            </div>
        </div>
    );
}
