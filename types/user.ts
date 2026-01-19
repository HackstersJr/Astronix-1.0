// User Types
export type UserRole = 'participant' | 'admin' | 'event_head';

export interface User {
    id: string;
    email: string;
    name: string;
    phone: string;
    college: string;
    role: UserRole;
    registeredEvents: string[];
}
