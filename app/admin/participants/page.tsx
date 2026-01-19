'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Badge } from '@/components/ui';
import { mockUsers } from '@/data/mock/users';
import { mockRegistrations } from '@/data/mock/registrations';
import { mockEvents } from '@/data/mock/events';
import { useAuth } from '@/context/AuthContext';

export default function ParticipantsPage() {
    const { user, isAuthenticated } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');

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

    // Get participants only
    const participants = mockUsers.filter(u => u.role === 'participant');

    // Filter by search query
    const filteredParticipants = participants.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.college.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Get registrations for each participant
    const participantsWithData = filteredParticipants.map(p => {
        const regs = mockRegistrations.filter(r => r.userId === p.id);
        const events = regs.map(r => mockEvents.find(e => e.id === r.eventId)).filter(Boolean);
        const paidCount = regs.filter(r => r.paymentStatus === 'paid').length;

        return {
            ...p,
            registrations: regs,
            events,
            paidCount,
            pendingCount: regs.length - paidCount
        };
    });

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Link href="/admin" className="text-[#A0A0B0] hover:text-white text-sm mb-2 inline-block">
                            ← Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-bold text-white">Participants</h1>
                    </div>
                </div>

                {/* Search */}
                <Card hover={false} className="mb-6">
                    <CardContent className="p-4">
                        <Input
                            placeholder="Search by name, email, or college..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </CardContent>
                </Card>

                {/* Results */}
                <Card hover={false}>
                    <CardHeader>
                        <CardTitle>
                            {filteredParticipants.length} Participant{filteredParticipants.length !== 1 ? 's' : ''} Found
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#1A1B25]">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Name</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Email</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">College</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Events</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Status</th>
                                        <th className="text-right py-3 px-4 text-sm font-medium text-[#606070]">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {participantsWithData.map((participant) => (
                                        <tr key={participant.id} className="border-b border-[#1A1B25] hover:bg-[#050509]">
                                            <td className="py-3 px-4">
                                                <span className="text-white font-medium">{participant.name}</span>
                                            </td>
                                            <td className="py-3 px-4 text-[#A0A0B0]">{participant.email}</td>
                                            <td className="py-3 px-4 text-[#A0A0B0]">{participant.college}</td>
                                            <td className="py-3 px-4 text-center text-[#00D9FF]">
                                                {participant.registrations.length}
                                            </td>
                                            <td className="py-3 px-4 text-center">
                                                {participant.pendingCount > 0 ? (
                                                    <Badge variant="warning">
                                                        {participant.pendingCount} pending
                                                    </Badge>
                                                ) : participant.paidCount > 0 ? (
                                                    <Badge variant="success">All paid</Badge>
                                                ) : (
                                                    <span className="text-[#606070]">-</span>
                                                )}
                                            </td>
                                            <td className="py-3 px-4 text-right">
                                                <Button variant="ghost" size="sm">View Details</Button>
                                            </td>
                                        </tr>
                                    ))}
                                    {participantsWithData.length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="py-8 text-center text-[#606070]">
                                                No participants found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
