// Registration / Order Types
export type PaymentStatus = 'pending' | 'paid' | 'failed';

export interface Registration {
    id: string;
    eventId: string;
    teamId: string | null;
    userId: string;
    paymentStatus: PaymentStatus;
    amount: number;
    createdAt: string;
    paidAt: string | null;
}
