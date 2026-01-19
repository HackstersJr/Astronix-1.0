'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge, Input } from '@/components/ui';
import { mockEvents } from '@/data/mock/events';
import { useAuth } from '@/context/AuthContext';

export default function ResultsPage() {
    const { user, isAuthenticated } = useAuth();
    const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

    const isAdmin = user?.role === 'admin' || user?.role === 'event_head';

    if (!isAuthenticated || !isAdmin) {
        return (
            <div className="min-h-screen flex items-center justify-center py-12 px-4">
                <div className="text-center">
                    <div className="text-4xl mb-4">🔒</div>
                    <h2 className="text-xl font-semibold text-white mb-2">Admin Access Required</h2>
                    <p className="text-[#606070]">You need admin privileges to access this page</p>
                </div>
            </div>
        );
    }

    const selectedEventData = mockEvents.find(e => e.id === selectedEvent);

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link href="/admin" className="text-[#A0A0B0] hover:text-white text-sm mb-2 inline-block">
                        ← Back to Dashboard
                    </Link>
                    <h1 className="text-3xl font-bold text-white">Results Management</h1>
                    <p className="text-[#A0A0B0] mt-2">Enter and publish event results</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Event List */}
                    <Card hover={false} className="lg:col-span-1">
                        <CardHeader>
                            <CardTitle>Select Event</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {mockEvents.map((event) => (
                                    <button
                                        key={event.id}
                                        onClick={() => setSelectedEvent(event.id)}
                                        className={`w-full text-left p-3 rounded-lg transition-all ${selectedEvent === event.id
                                                ? 'bg-[#00D9FF]/10 border border-[#00D9FF]/30'
                                                : 'bg-[#050509] hover:bg-[#0F1018] border border-transparent'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-white font-medium text-sm">{event.name}</span>
                                            <Badge variant="category" category={event.category}>
                                                {event.category}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-[#606070] mt-1">Day {event.day}</p>
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Results Form */}
                    <Card hover={false} className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>
                                {selectedEventData ? `Results: ${selectedEventData.name}` : 'Enter Results'}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {selectedEventData ? (
                                <div className="space-y-6">
                                    {/* Prize positions */}
                                    {selectedEventData.prizes.map((prize, index) => (
                                        <div key={index} className="p-4 bg-[#050509] rounded-lg">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="text-2xl">
                                                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                                                </span>
                                                <div>
                                                    <h4 className="text-white font-medium">{prize.position}</h4>
                                                    <p className="text-xs text-[#00D9FF]">{prize.reward}</p>
                                                </div>
                                            </div>
                                            <Input
                                                placeholder={`Enter team/participant name for ${prize.position}`}
                                            />
                                        </div>
                                    ))}

                                    {/* Special awards */}
                                    <div className="border-t border-[#1A1B25] pt-6">
                                        <h4 className="text-white font-medium mb-4">Special Awards (Optional)</h4>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <Input placeholder="Best Performer" />
                                            <Input placeholder="Special Mention" />
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-3 justify-end pt-4">
                                        <Button variant="secondary">Save Draft</Button>
                                        <Button>Publish Results</Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-4xl mb-4">🏆</div>
                                    <p className="text-[#606070]">Select an event to enter results</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
