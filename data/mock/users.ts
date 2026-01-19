import { User } from '@/types';

export const mockUsers: User[] = [
    {
        id: 'user-1',
        email: 'john.doe@example.com',
        name: 'John Doe',
        phone: '+91 98765 43210',
        college: 'ABC Engineering College',
        role: 'participant',
        registeredEvents: ['tech-hackathon', 'gaming-valorant']
    },
    {
        id: 'user-2',
        email: 'jane.smith@example.com',
        name: 'Jane Smith',
        phone: '+91 87654 32109',
        college: 'XYZ Institute of Technology',
        role: 'participant',
        registeredEvents: ['cultural-dance']
    },
    {
        id: 'admin-1',
        email: 'admin@astronix.fest',
        name: 'Admin User',
        phone: '+91 76543 21098',
        college: 'Host University',
        role: 'admin',
        registeredEvents: []
    },
    {
        id: 'eventhead-1',
        email: 'priya.sharma@astronix.fest',
        name: 'Priya Sharma',
        phone: '+91 65432 10987',
        college: 'Host University',
        role: 'event_head',
        registeredEvents: []
    }
];

export const currentUser: User = mockUsers[0];

export function getUserById(id: string): User | undefined {
    return mockUsers.find(user => user.id === id);
}

export function getUsersByRole(role: string): User[] {
    return mockUsers.filter(user => user.role === role);
}
