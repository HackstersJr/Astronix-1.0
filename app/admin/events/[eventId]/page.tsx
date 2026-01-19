'use client';

import { use } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '@/components/ui';
import { getEventById } from '@/data/mock/events';
import { mockRegistrations } from '@/data/mock/registrations';
import { mockUsers } from '@/data/mock/users';
import { mockTeams } from '@/data/mock/teams';
import { useAuth } from '@/context/AuthContext';
import { formatCurrency, formatTime } from '@/lib/utils';
import { notFound } from 'next/navigation';

interface EventManagementPageProps {
    params: Promise<{ eventId: string }>;
}

export default function EventManagementPage({ params }: EventManagementPageProps) {
    const { eventId } = use(params);
    const { user, isAuthenticated } = useAuth();
    const event = getEventById(eventId);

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

    if (!event) {
        notFound();
    }

    // Get registrations for this event
    const eventRegistrations = mockRegistrations.filter(r => r.eventId === event.id);
    const paidRegistrations = eventRegistrations.filter(r => r.paymentStatus === 'paid');
    const pendingRegistrations = eventRegistrations.filter(r => r.paymentStatus === 'pending');

    // Get teams for this event
    const eventTeams = mockTeams.filter(t => t.eventId === event.id);

    // Get registered users
    const registeredUsers = eventRegistrations.map(reg => ({
        ...reg,
        user: mockUsers.find(u => u.id === reg.userId),
        team: mockTeams.find(t => t.id === reg.teamId)
    }));

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link href="/admin" className="text-[#A0A0B0] hover:text-white text-sm mb-2 inline-block">
                        ← Back to Dashboard
                    </Link>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white">{event.name}</h1>
                            <div className="flex items-center gap-3 mt-2">
                                <Badge variant="category" category={event.category}>
                                    {event.category}
                                </Badge>
                                <span className="text-[#A0A0B0]">Day {event.day} • {formatTime(event.startTime)}</span>
                            </div>
                        </div>
                        <Link href={`/events/${event.id}`}>
                            <Button variant="ghost">View Public Page →</Button>
                        </Link>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Registrations</div>
                        <div className="text-2xl font-bold text-[#00D9FF]">{eventRegistrations.length}</div>
                        <div className="text-xs text-[#606070] mt-1">
                            of {event.maxParticipants} max
                        </div>
                    </Card>
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Paid</div>
                        <div className="text-2xl font-bold text-green-400">{paidRegistrations.length}</div>
                    </Card>
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Pending</div>
                        <div className="text-2xl font-bold text-yellow-400">{pendingRegistrations.length}</div>
                    </Card>
                    <Card hover={false} className="p-4">
                        <div className="text-sm text-[#606070] mb-1">Revenue</div>
                        <div className="text-2xl font-bold text-[#8B5CF6]">
                            {formatCurrency(paidRegistrations.reduce((sum, r) => sum + r.amount, 0))}
                        </div>
                    </Card>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3 mb-8">
                    <Button>Download Participant List</Button>
                    <Button variant="secondary">Send Reminder</Button>
                    <Button variant="secondary">Export Attendance Sheet</Button>
                </div>

                {/* Registrations Table */}
                <Card hover={false}>
                    <CardHeader>
                        <CardTitle>Registrations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#1A1B25]">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Participant</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Team</th>
                                        <th className="text-right py-3 px-4 text-sm font-medium text-[#606070]">Amount</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Status</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Registered On</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {registeredUsers.map((reg) => (
                                        <tr key={reg.id} className="border-b border-[#1A1B25] hover:bg-[#050509]">
                                            <td className="py-3 px-4">
                                                <div>
                                                    <span className="text-white font-medium">{reg.user?.name}</span>
                                                    <p className="text-xs text-[#606070]">{reg.user?.email}</p>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4 text-[#A0A0B0]">
                                                {reg.team?.name || '-'}
                                            </td>
                                            <td className="py-3 px-4 text-right text-[#00D9FF]">
                                                {formatCurrency(reg.amount)}
                                            </td>
                                            <td className="py-3 px-4 text-center">
                                                <Badge variant={reg.paymentStatus === 'paid' ? 'success' : 'warning'}>
                                                    {reg.paymentStatus}
                                                </Badge>
                                            </td>
                                            <td className="py-3 px-4 text-center text-[#606070] text-sm">
                                                {new Date(reg.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                    {registeredUsers.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="py-8 text-center text-[#606070]">
                                                No registrations yet
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Teams Section (for team events) */}
                {event.teamSize.max > 1 && eventTeams.length > 0 && (
                    <Card hover={false} className="mt-6">
                        <CardHeader>
                            <CardTitle>Teams ({eventTeams.length})</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {eventTeams.map((team) => (
                                    <div key={team.id} className="p-4 bg-[#050509] rounded-lg">
                                        <h4 className="text-white font-medium mb-2">{team.name}</h4>
                                        <div className="space-y-1">
                                            {team.members.map((member) => (
                                                <div key={member.userId} className="flex items-center justify-between text-sm">
                                                    <span className={member.confirmed ? 'text-[#A0A0B0]' : 'text-[#606070]'}>
                                                        {member.name}
                                                        {team.leaderId === member.userId && (
                                                            <span className="ml-2 text-xs text-[#00D9FF]">(Leader)</span>
                                                        )}
                                                    </span>
                                                    {member.confirmed ? (
                                                        <Badge variant="success">Confirmed</Badge>
                                                    ) : (
                                                        <Badge variant="warning">Pending</Badge>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
