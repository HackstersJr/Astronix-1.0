'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Event } from '@/types';

interface EventTabsProps {
    event: Event;
}

type TabId = 'overview' | 'rules' | 'rounds' | 'prizes' | 'judging' | 'contacts';

export function EventTabs({ event }: EventTabsProps) {
    const [activeTab, setActiveTab] = useState<TabId>('overview');

    // Build tabs dynamically based on available data
    const tabs: { id: TabId; label: string }[] = [
        { id: 'overview', label: 'Overview' },
        { id: 'rules', label: 'Rules' },
        { id: 'rounds', label: 'Rounds' },
        { id: 'prizes', label: 'Prizes' },
        ...(event.judgingCriteria && event.judgingCriteria.length > 0
            ? [{ id: 'judging' as TabId, label: 'Judging' }]
            : []),
        { id: 'contacts', label: 'Contacts' }
    ];

    return (
        <div>
            {/* Tab Navigation */}
            <div className="flex gap-1 p-1 bg-[#0A0B12] rounded-lg border border-[#1A1B25] mb-6 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap',
                            activeTab === tab.id
                                ? 'bg-[#00D9FF] text-[#02030A]'
                                : 'text-[#A0A0B0] hover:text-white hover:bg-[#1A1B25]'
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="animate-fade-in">
                {activeTab === 'overview' && (
                    <div className="space-y-6">
                        {/* Tagline */}
                        {event.tagline && (
                            <p className="text-lg text-[#00D9FF] font-medium italic">{event.tagline}</p>
                        )}

                        {/* Description */}
                        <p className="text-[#A0A0B0] leading-relaxed">{event.description}</p>

                        {/* Objectives */}
                        {event.objectives && event.objectives.length > 0 && (
                            <div>
                                <h4 className="text-white font-semibold mb-3">🎯 Objectives</h4>
                                <ul className="space-y-2">
                                    {event.objectives.map((obj, index) => (
                                        <li key={index} className="flex gap-2 text-[#A0A0B0]">
                                            <span className="text-[#00D9FF]">•</span>
                                            <span>{obj}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Eligibility */}
                        {event.eligibility && event.eligibility.length > 0 && (
                            <div>
                                <h4 className="text-white font-semibold mb-3">✅ Eligibility</h4>
                                <ul className="space-y-2">
                                    {event.eligibility.map((item, index) => (
                                        <li key={index} className="flex gap-2 text-[#A0A0B0]">
                                            <span className="text-green-400">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Quick Info Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-[#0A0B12] border border-[#1A1B25] rounded-lg p-4">
                                <div className="text-sm text-[#606070] mb-1">Registration Fee</div>
                                <div className="text-xl font-semibold text-[#00D9FF]">
                                    {event.fee === 0 ? 'Free' : `₹${event.fee}`}
                                </div>
                            </div>
                            <div className="bg-[#0A0B12] border border-[#1A1B25] rounded-lg p-4">
                                <div className="text-sm text-[#606070] mb-1">Team Size</div>
                                <div className="text-xl font-semibold text-white">
                                    {event.teamSize.min === event.teamSize.max
                                        ? event.teamSize.min === 1 ? 'Solo' : `${event.teamSize.min} members`
                                        : `${event.teamSize.min}-${event.teamSize.max} members`}
                                </div>
                            </div>
                        </div>

                        {/* Requirements */}
                        {event.requirements && event.requirements.length > 0 && (
                            <div className="bg-[#0A0B12] border border-[#1A1B25] rounded-lg p-4">
                                <h4 className="text-white font-semibold mb-3">📋 Requirements</h4>
                                <ul className="space-y-2">
                                    {event.requirements.map((req, index) => (
                                        <li key={index} className="text-sm text-[#A0A0B0]">• {req}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Safety Notes */}
                        {event.safetyNotes && event.safetyNotes.length > 0 && (
                            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <h4 className="text-yellow-400 font-semibold mb-3">⚠️ Safety Notes</h4>
                                <ul className="space-y-2">
                                    {event.safetyNotes.map((note, index) => (
                                        <li key={index} className="text-sm text-yellow-400/80">{note}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Disqualification Rules */}
                        {event.disqualificationRules && event.disqualificationRules.length > 0 && (
                            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                                <h4 className="text-red-400 font-semibold mb-3">🚫 Disqualification Rules</h4>
                                <ul className="space-y-2">
                                    {event.disqualificationRules.map((rule, index) => (
                                        <li key={index} className="text-sm text-red-400/80">• {rule}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'rules' && (
                    <div>
                        <ul className="space-y-3">
                            {event.rules.map((rule, index) => (
                                <li key={index} className="flex gap-3">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1A1B25] text-[#A0A0B0] text-sm flex items-center justify-center">
                                        {index + 1}
                                    </span>
                                    <span className="text-[#A0A0B0]">{rule}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {activeTab === 'rounds' && (
                    <div className="space-y-4">
                        {event.rounds.map((round, index) => (
                            <div key={index} className="bg-[#0A0B12] border border-[#1A1B25] rounded-lg p-4">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="px-2 py-1 bg-[#8B5CF6]/20 text-[#8B5CF6] text-xs font-medium rounded">
                                        Phase {index + 1}
                                    </span>
                                    <h4 className="font-semibold text-white">{round.name}</h4>
                                </div>
                                <p className="text-sm text-[#606070]">{round.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'prizes' && (
                    <div className="space-y-4">
                        {event.prizes.length > 0 ? (
                            event.prizes.map((prize, index) => (
                                <div key={index} className="bg-[#0A0B12] border border-[#1A1B25] rounded-lg p-4 flex items-center gap-4">
                                    <div className={cn(
                                        'w-10 h-10 rounded-full flex items-center justify-center text-xl',
                                        index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                                            index === 1 ? 'bg-gray-400/20 text-gray-300' :
                                                index === 2 ? 'bg-orange-600/20 text-orange-400' :
                                                    'bg-[#1A1B25] text-[#606070]'
                                    )}>
                                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">{prize.position}</h4>
                                        <p className="text-sm text-[#00D9FF]">{prize.reward}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-[#606070] text-center py-4">Prize details to be announced</p>
                        )}
                    </div>
                )}

                {activeTab === 'judging' && event.judgingCriteria && (
                    <div className="space-y-4">
                        <p className="text-[#A0A0B0] mb-4">Projects will be evaluated based on the following criteria:</p>
                        {event.judgingCriteria.map((criteria, index) => (
                            <div key={index} className="bg-[#0A0B12] border border-[#1A1B25] rounded-lg p-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="font-semibold text-white">{criteria.criterion}</h4>
                                    <span className="px-2 py-1 bg-[#00D9FF]/20 text-[#00D9FF] text-sm font-medium rounded">
                                        {criteria.weightage}
                                    </span>
                                </div>
                                <p className="text-sm text-[#606070]">{criteria.description}</p>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'contacts' && (
                    <div className="space-y-4">
                        {event.contacts.map((contact, index) => (
                            <div key={index} className="bg-[#0A0B12] border border-[#1A1B25] rounded-lg p-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#1A1B25] flex items-center justify-center text-white font-semibold">
                                        {contact.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white">{contact.name}</h4>
                                        <p className="text-sm text-[#606070]">{contact.role}</p>
                                        {contact.phone !== 'Not specified in official document' ? (
                                            <a
                                                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                                                className="text-sm text-[#00D9FF] hover:underline"
                                            >
                                                {contact.phone}
                                            </a>
                                        ) : (
                                            <span className="text-sm text-[#606070] italic">Contact details to be announced</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
