'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui';
import { mockEvents } from '@/data/mock/events';
import { mockRegistrations } from '@/data/mock/registrations';
import { useAuth } from '@/context/AuthContext';
import { formatTime, formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
    const { user, isAuthenticated } = useAuth();

    // Get user's registered events
    const userRegistrations = mockRegistrations.filter(r => r.userId === 'user-1');
    const registeredEventIds = userRegistrations.map(r => r.eventId);
    const registeredEvents = mockEvents.filter(e => registeredEventIds.includes(e.id));

    // Get today's schedule (mock: show Day 1 events)
    const todayEvents = registeredEvents.filter(e => e.day === 1);

    // Payment summary
    const totalAmount = userRegistrations.reduce((sum, r) => sum + r.amount, 0);
    const paidAmount = userRegistrations.filter(r => r.paymentStatus === 'paid').reduce((sum, r) => sum + r.amount, 0);
    const pendingAmount = totalAmount - paidAmount;

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center py-12 px-4">
                <div className="text-center">
                    <div className="text-4xl mb-4">🔒</div>
                    <h2 className="text-xl font-semibold text-white mb-2">Login Required</h2>
                    <p className="text-[#606070] mb-6">Please login to access your dashboard</p>
                    <Link href="/auth/login">
                        <Button>Login</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Welcome back, {user?.name.split(' ')[0]}! 👋
                    </h1>
                    <p className="text-[#A0A0B0]">Here&apos;s your fest overview</p>
                </div>

                {/* Dashboard Grid - Exactly 4 Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1: My Events */}
                    <Card className="h-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>My Events</CardTitle>
                                <span className="text-2xl">🎯</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {registeredEvents.length > 0 ? (
                                <div className="space-y-3">
                                    {registeredEvents.slice(0, 3).map((event) => {
                                        const registration = userRegistrations.find(r => r.eventId === event.id);
                                        return (
                                            <Link key={event.id} href={`/events/${event.id}`}>
                                                <div className="p-3 bg-[#050509] rounded-lg hover:bg-[#0F1018] transition-colors cursor-pointer">
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <h4 className="text-white font-medium text-sm">{event.name}</h4>
                                                            <p className="text-[#606070] text-xs mt-1">
                                                                Day {event.day} • {formatTime(event.startTime)}
                                                            </p>
                                                        </div>
                                                        <Badge
                                                            variant={registration?.paymentStatus === 'paid' ? 'success' : 'warning'}
                                                        >
                                                            {registration?.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                    {registeredEvents.length > 3 && (
                                        <p className="text-sm text-[#606070] text-center pt-2">
                                            +{registeredEvents.length - 3} more events
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-6">
                                    <p className="text-[#606070] text-sm mb-3">No events registered yet</p>
                                    <Link href="/events">
                                        <Button variant="secondary" size="sm">Browse Events</Button>
                                    </Link>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Card 2: Today's Schedule */}
                    <Card className="h-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Today&apos;s Schedule</CardTitle>
                                <span className="text-2xl">📅</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {todayEvents.length > 0 ? (
                                <div className="space-y-3">
                                    {todayEvents.map((event) => (
                                        <div key={event.id} className="flex items-center gap-4 p-3 bg-[#050509] rounded-lg">
                                            <div className="text-[#00D9FF] font-mono font-medium text-sm">
                                                {formatTime(event.startTime)}
                                            </div>
                                            <div className="h-8 w-px bg-[#1A1B25]" />
                                            <div>
                                                <h4 className="text-white font-medium text-sm">{event.name}</h4>
                                                <p className="text-[#606070] text-xs">{event.venue}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-6">
                                    <p className="text-[#606070] text-sm">No events scheduled for today</p>
                                </div>
                            )}
                            <Link href="/schedule" className="block mt-4">
                                <Button variant="ghost" size="sm" className="w-full">
                                    View Full Schedule →
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Card 3: Payments & Invoices */}
                    <Card className="h-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Payments & Invoices</CardTitle>
                                <span className="text-2xl">💳</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-[#050509] rounded-lg">
                                        <p className="text-[#606070] text-xs mb-1">Total Due</p>
                                        <p className="text-xl font-semibold text-white">{formatCurrency(totalAmount)}</p>
                                    </div>
                                    <div className="p-3 bg-[#050509] rounded-lg">
                                        <p className="text-[#606070] text-xs mb-1">Paid</p>
                                        <p className="text-xl font-semibold text-green-400">{formatCurrency(paidAmount)}</p>
                                    </div>
                                </div>

                                {pendingAmount > 0 && (
                                    <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-yellow-400 text-sm font-medium">Pending Payment</p>
                                                <p className="text-yellow-400/70 text-xs mt-1">{formatCurrency(pendingAmount)}</p>
                                            </div>
                                            <Button size="sm">Pay Now</Button>
                                        </div>
                                    </div>
                                )}

                                <div className="text-center pt-2">
                                    <button className="text-sm text-[#00D9FF] hover:underline">
                                        Download Invoice →
                                    </button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Card 4: ID Card */}
                    <Card className="h-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Your ID Card</CardTitle>
                                <span className="text-2xl">🎫</span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center">
                                {/* QR Code Placeholder */}
                                <div className="w-32 h-32 mx-auto bg-white rounded-lg flex items-center justify-center mb-4">
                                    <div className="grid grid-cols-5 gap-1">
                                        {[...Array(25)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={`w-4 h-4 rounded-sm ${Math.random() > 0.5 ? 'bg-[#02030A]' : 'bg-white'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <p className="text-white font-semibold">{user?.name}</p>
                                <p className="text-[#606070] text-sm">{user?.college || 'Participant'}</p>
                                <p className="text-[#00D9FF] text-xs font-mono mt-2">
                                    ID: {user?.id?.toUpperCase().slice(-8)}
                                </p>

                                <Button variant="secondary" size="sm" className="mt-4 w-full">
                                    Download ID Card
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
