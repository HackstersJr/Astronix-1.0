'use client';

import { cn } from '@/lib/utils';
import { useState } from 'react';

interface Tab {
    id: string;
    label: string;
}

interface TabsProps {
    tabs: Tab[];
    defaultTab?: string;
    onChange?: (tabId: string) => void;
    className?: string;
}

export function Tabs({ tabs, defaultTab, onChange, className }: TabsProps) {
    const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

    const handleTabChange = (tabId: string) => {
        setActiveTab(tabId);
        onChange?.(tabId);
    };

    return (
        <div className={cn('flex gap-1 p-1 bg-[#0A0B12] rounded-lg border border-[#1A1B25]', className)}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={cn(
                        'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200',
                        activeTab === tab.id
                            ? 'bg-[#00D9FF] text-[#02030A]'
                            : 'text-[#A0A0B0] hover:text-white hover:bg-[#1A1B25]'
                    )}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}

interface TabContentProps {
    activeTab: string;
    tabId: string;
    children: React.ReactNode;
}

export function TabContent({ activeTab, tabId, children }: TabContentProps) {
    if (activeTab !== tabId) return null;
    return <div className="animate-fade-in">{children}</div>;
}
