// Event Types
export type EventCategory = 'technical' | 'cultural' | 'sports' | 'workshop' | 'gaming' | 'exhibition' | 'experience';

export interface EventContact {
  name: string;
  phone: string;
  role: string;
}

export interface EventRound {
  name: string;
  description: string;
}

export interface EventPrize {
  position: string;
  reward: string;
}

export interface JudgingCriteria {
  criterion: string;
  description: string;
  weightage: string;
}

export interface Event {
  id: string;
  name: string;
  tagline?: string;
  category: EventCategory;
  description: string;
  objectives?: string[];
  eligibility?: string[];
  day: 1 | 2 | 3 | (1 | 2 | 3)[];
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  fee: number;
  teamSize: {
    min: number;
    max: number;
  };
  rules: string[];
  rounds: EventRound[];
  prizes: EventPrize[];
  judgingCriteria?: JudgingCriteria[];
  disqualificationRules?: string[];
  safetyNotes?: string[];
  requirements?: string[];
  contacts: EventContact[];
  registrationOpen: boolean;
  maxParticipants: number;
  currentParticipants: number;
}
