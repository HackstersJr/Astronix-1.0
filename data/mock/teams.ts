import { Team } from '@/types';

export const mockTeams: Team[] = [
    {
        id: 'team-1',
        eventId: 'tech-hackathon',
        name: 'Code Crusaders',
        leaderId: 'user-1',
        members: [
            { userId: 'user-1', name: 'John Doe', email: 'john.doe@example.com', confirmed: true },
            { userId: 'user-2', name: 'Jane Smith', email: 'jane.smith@example.com', confirmed: true },
            { userId: 'user-3', name: 'Alex Johnson', email: 'alex.j@example.com', confirmed: true },
            { userId: 'user-4', name: 'Sam Wilson', email: 'sam.w@example.com', confirmed: false }
        ],
        createdAt: '2024-02-28T10:30:00Z'
    },
    {
        id: 'team-2',
        eventId: 'gaming-valorant',
        name: 'Pixel Warriors',
        leaderId: 'user-1',
        members: [
            { userId: 'user-1', name: 'John Doe', email: 'john.doe@example.com', confirmed: true },
            { userId: 'user-5', name: 'Chris Evans', email: 'chris.e@example.com', confirmed: true },
            { userId: 'user-6', name: 'Mike Brown', email: 'mike.b@example.com', confirmed: true },
            { userId: 'user-7', name: 'David Lee', email: 'david.l@example.com', confirmed: true },
            { userId: 'user-8', name: 'Ryan Garcia', email: 'ryan.g@example.com', confirmed: true }
        ],
        createdAt: '2024-03-01T14:00:00Z'
    }
];

export function getTeamById(id: string): Team | undefined {
    return mockTeams.find(team => team.id === id);
}

export function getTeamsByEvent(eventId: string): Team[] {
    return mockTeams.filter(team => team.eventId === eventId);
}

export function getTeamsByUser(userId: string): Team[] {
    return mockTeams.filter(team =>
        team.leaderId === userId || team.members.some(m => m.userId === userId)
    );
}
