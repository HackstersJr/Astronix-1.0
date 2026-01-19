// Team Types
export interface TeamMember {
    userId: string;
    name: string;
    email: string;
    confirmed: boolean;
}

export interface Team {
    id: string;
    eventId: string;
    name: string;
    leaderId: string;
    members: TeamMember[];
    createdAt: string;
}
