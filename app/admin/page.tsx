'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui';
import { mockEvents } from '@/data/mock/events';
import { mockRegistrations } from '@/data/mock/registrations';
import { useAuth } from '@/context/AuthContext';

export default function AdminDashboardPage() {
    const { user, isAuthenticated } = useAuth();

    const isAdmin = user?.role === 'admin' || user?.role === 'event_head';

    if (!isAuthenticated || !isAdmin) {
        return (
            <div className="min-h-screen flex items-center justify-center py-12 px-4">
                <div className="text-center">
                    <div className="text-4xl mb-4">🔒</div>
                    <h2 className="text-xl font-semibold text-white mb-2">Admin Access Required</h2>
                    <p className="text-[#606070] mb-6">You need admin privileges to access this page</p>
                    <Link href="/auth/login">
                        <Button>Login as Admin</Button>
                    </Link>
                </div>
            </div>
        );
    }

    // Calculate stats per event
    const eventsWithStats = mockEvents.map(event => {
        const registrations = mockRegistrations.filter(r => r.eventId === event.id);
        const paidCount = registrations.filter(r => r.paymentStatus === 'paid').length;
        const pendingCount = registrations.filter(r => r.paymentStatus === 'pending').length;
        const totalRevenue = registrations.filter(r => r.paymentStatus === 'paid').reduce((sum, r) => sum + r.amount, 0);

        return {
            ...event,
            registrationCount: registrations.length,
            paidCount,
            pendingCount,
            totalRevenue
        };
    });

    // Summary stats
    const totalRegistrations = mockRegistrations.length;
    const totalPaid = mockRegistrations.filter(r => r.paymentStatus === 'paid').length;
    const totalPending = mockRegistrations.filter(r => r.paymentStatus === 'pending').length;
    const totalRevenue = mockRegistrations
        .filter(r => r.paymentStatus === 'paid')
        .reduce((sum, r) => sum + r.amount, 0);

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                    <p className="text-[#A0A0B0]">Manage events, participants, and payments</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Total Events</div>
                        <div className="text-2xl font-bold text-white">{mockEvents.length}</div>
                    </Card>
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Registrations</div>
                        <div className="text-2xl font-bold text-[#00D9FF]">{totalRegistrations}</div>
                    </Card>
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Paid</div>
                        <div className="text-2xl font-bold text-green-400">{totalPaid}</div>
                    </Card>
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Revenue</div>
                        <div className="text-2xl font-bold text-[#8B5CF6]">₹{totalRevenue.toLocaleString()}</div>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <Link href="/admin/participants">
                        <Card className="p-4 cursor-pointer text-center">
                            <span className="text-2xl mb-2 block">👥</span>
                            <span className="text-sm text-white">Search Participants</span>
                        </Card>
                    </Link>
                    <Link href="/admin/payments">
                        <Card className="p-4 cursor-pointer text-center">
                            <span className="text-2xl mb-2 block">💳</span>
                            <span className="text-sm text-white">Payment Status</span>
                            {totalPending > 0 && (
                                <Badge variant="warning" className="ml-2">{totalPending}</Badge>
                            )}
                        </Card>
                    </Link>
                    <Link href="/admin/results">
                        <Card className="p-4 cursor-pointer text-center">
                            <span className="text-2xl mb-2 block">🏆</span>
                            <span className="text-sm text-white">Results</span>
                        </Card>
                    </Link>
                    <Card className="p-4 text-center opacity-50 cursor-not-allowed">
                        <span className="text-2xl mb-2 block">📊</span>
                        <span className="text-sm text-white">Reports</span>
                        <span className="text-xs text-[#606070] block mt-1">Coming soon</span>
                    </Card>
                </div>

                {/* Events Table */}
                <Card hover={false}>
                    <CardHeader>
                        <CardTitle>All Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#1A1B25]">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Event</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Category</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Day</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Registrations</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Paid</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Pending</th>
                                        <th className="text-right py-3 px-4 text-sm font-medium text-[#606070]">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {eventsWithStats.map((event) => (
                                        <tr key={event.id} className="border-b border-[#1A1B25] hover:bg-[#050509]">
                                            <td className="py-3 px-4">
                                                <span className="text-white font-medium">{event.name}</span>
                                            </td>
                                            <td className="py-3 px-4">
                                                <Badge variant="category" category={event.category}>
                                                    {event.category}
                                                </Badge>
                                            </td>
                                            <td className="py-3 px-4 text-[#A0A0B0]">Day {event.day}</td>
                                            <td className="py-3 px-4 text-center text-[#00D9FF]">{event.registrationCount}</td>
                                            <td className="py-3 px-4 text-center text-green-400">{event.paidCount}</td>
                                            <td className="py-3 px-4 text-center">
                                                {event.pendingCount > 0 ? (
                                                    <Badge variant="warning">{event.pendingCount}</Badge>
                                                ) : (
                                                    <span className="text-[#606070]">0</span>
                                                )}
                                            </td>
                                            <td className="py-3 px-4 text-right">
                                                <Link href={`/admin/events/${event.id}`}>
                                                    <Button variant="ghost" size="sm">Manage</Button>
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
