'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge, Modal } from '@/components/ui';
import { mockRegistrations } from '@/data/mock/registrations';
import { mockEvents } from '@/data/mock/events';
import { mockUsers } from '@/data/mock/users';
import { useAuth } from '@/context/AuthContext';
import { formatCurrency } from '@/lib/utils';
import { Registration } from '@/types';

export default function PaymentsPage() {
    const { user, isAuthenticated } = useAuth();
    const [filter, setFilter] = useState<'all' | 'pending' | 'paid'>('all');
    const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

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

    // Filter registrations
    const filteredRegistrations = mockRegistrations.filter(r => {
        if (filter === 'pending') return r.paymentStatus === 'pending';
        if (filter === 'paid') return r.paymentStatus === 'paid';
        return true;
    });

    // Enrich with event and user data
    const registrationsWithData = filteredRegistrations.map(reg => ({
        ...reg,
        event: mockEvents.find(e => e.id === reg.eventId),
        user: mockUsers.find(u => u.id === reg.userId)
    }));

    const handleMarkAsPaid = (registration: Registration) => {
        setSelectedRegistration(registration);
        setIsModalOpen(true);
    };

    const confirmMarkAsPaid = () => {
        // In a real app, this would make an API call
        console.log('Marking as paid:', selectedRegistration?.id);
        setIsModalOpen(false);
        setSelectedRegistration(null);
        // Show success message
    };

    return (
        <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Link href="/admin" className="text-[#A0A0B0] hover:text-white text-sm mb-2 inline-block">
                            ← Back to Dashboard
                        </Link>
                        <h1 className="text-3xl font-bold text-white">Payment Status</h1>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    <button
                        onClick={() => setFilter('all')}
                        className={`p-4 rounded-xl border transition-all ${filter === 'all'
                                ? 'bg-[#00D9FF]/10 border-[#00D9FF]/30'
                                : 'bg-[#0A0B12] border-[#1A1B25] hover:bg-[#0F1018]'
                            }`}
                    >
                        <div className="text-sm text-[#606070] mb-1">All</div>
                        <div className="text-2xl font-bold text-white">{mockRegistrations.length}</div>
                    </button>
                    <button
                        onClick={() => setFilter('pending')}
                        className={`p-4 rounded-xl border transition-all ${filter === 'pending'
                                ? 'bg-yellow-500/10 border-yellow-500/30'
                                : 'bg-[#0A0B12] border-[#1A1B25] hover:bg-[#0F1018]'
                            }`}
                    >
                        <div className="text-sm text-[#606070] mb-1">Pending</div>
                        <div className="text-2xl font-bold text-yellow-400">
                            {mockRegistrations.filter(r => r.paymentStatus === 'pending').length}
                        </div>
                    </button>
                    <button
                        onClick={() => setFilter('paid')}
                        className={`p-4 rounded-xl border transition-all ${filter === 'paid'
                                ? 'bg-green-500/10 border-green-500/30'
                                : 'bg-[#0A0B12] border-[#1A1B25] hover:bg-[#0F1018]'
                            }`}
                    >
                        <div className="text-sm text-[#606070] mb-1">Paid</div>
                        <div className="text-2xl font-bold text-green-400">
                            {mockRegistrations.filter(r => r.paymentStatus === 'paid').length}
                        </div>
                    </button>
                </div>

                {/* Table */}
                <Card hover={false}>
                    <CardHeader>
                        <CardTitle>
                            {filter === 'all' ? 'All Payments' : filter === 'pending' ? 'Pending Payments' : 'Completed Payments'}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#1A1B25]">
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Participant</th>
                                        <th className="text-left py-3 px-4 text-sm font-medium text-[#606070]">Event</th>
                                        <th className="text-right py-3 px-4 text-sm font-medium text-[#606070]">Amount</th>
                                        <th className="text-center py-3 px-4 text-sm font-medium text-[#606070]">Status</th>
                                        <th className="text-right py-3 px-4 text-sm font-medium text-[#606070]">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {registrationsWithData.map((reg) => (
                                        <tr key={reg.id} className="border-b border-[#1A1B25] hover:bg-[#050509]">
                                            <td className="py-3 px-4">
                                                <div>
                                                    <span className="text-white font-medium">{reg.user?.name}</span>
                                                    <p className="text-xs text-[#606070]">{reg.user?.email}</p>
                                                </div>
                                            </td>
                                            <td className="py-3 px-4 text-[#A0A0B0]">{reg.event?.name}</td>
                                            <td className="py-3 px-4 text-right text-[#00D9FF] font-medium">
                                                {formatCurrency(reg.amount)}
                                            </td>
                                            <td className="py-3 px-4 text-center">
                                                <Badge variant={reg.paymentStatus === 'paid' ? 'success' : 'warning'}>
                                                    {reg.paymentStatus}
                                                </Badge>
                                            </td>
                                            <td className="py-3 px-4 text-right">
                                                {reg.paymentStatus === 'pending' && (
                                                    <Button
                                                        variant="primary"
                                                        size="sm"
                                                        onClick={() => handleMarkAsPaid(reg)}
                                                    >
                                                        Mark as Paid
                                                    </Button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                {/* Confirmation Modal */}
                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Confirm Payment"
                >
                    <div className="space-y-4">
                        <p className="text-[#A0A0B0]">
                            Are you sure you want to mark this payment as received?
                        </p>
                        {selectedRegistration && (
                            <div className="p-3 bg-[#050509] rounded-lg">
                                <p className="text-white font-medium">
                                    {mockUsers.find(u => u.id === selectedRegistration.userId)?.name}
                                </p>
                                <p className="text-sm text-[#606070]">
                                    {mockEvents.find(e => e.id === selectedRegistration.eventId)?.name}
                                </p>
                                <p className="text-[#00D9FF] font-medium mt-1">
                                    {formatCurrency(selectedRegistration.amount)}
                                </p>
                            </div>
                        )}
                        <div className="flex gap-3 justify-end">
                            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={confirmMarkAsPaid}>
                                Confirm Payment
                            </Button>
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    );
}
