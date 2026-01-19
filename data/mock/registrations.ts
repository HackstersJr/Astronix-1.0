import { Registration } from '@/types';

export const mockRegistrations: Registration[] = [
    {
        id: 'reg-1',
        eventId: 'tech-hackathon',
        teamId: 'team-1',
        userId: 'user-1',
        paymentStatus: 'paid',
        amount: 500,
        createdAt: '2024-02-28T10:35:00Z',
        paidAt: '2024-02-28T11:00:00Z'
    },
    {
        id: 'reg-2',
        eventId: 'gaming-valorant',
        teamId: 'team-2',
        userId: 'user-1',
        paymentStatus: 'pending',
        amount: 400,
        createdAt: '2024-03-01T14:05:00Z',
        paidAt: null
    },
    {
        id: 'reg-3',
        eventId: 'cultural-dance',
        teamId: null,
        userId: 'user-2',
        paymentStatus: 'paid',
        amount: 200,
        createdAt: '2024-03-02T09:00:00Z',
        paidAt: '2024-03-02T09:15:00Z'
    }
];

export function getRegistrationById(id: string): Registration | undefined {
    return mockRegistrations.find(reg => reg.id === id);
}

export function getRegistrationsByUser(userId: string): Registration[] {
    return mockRegistrations.filter(reg => reg.userId === userId);
}

export function getRegistrationsByEvent(eventId: string): Registration[] {
    return mockRegistrations.filter(reg => reg.eventId === eventId);
}

export function getPendingRegistrations(): Registration[] {
    return mockRegistrations.filter(reg => reg.paymentStatus === 'pending');
}

export function getPaidRegistrations(): Registration[] {
    return mockRegistrations.filter(reg => reg.paymentStatus === 'paid');
}
