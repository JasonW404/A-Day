'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import ReminderModule from '@/components/ReminderModule';

export default function Home() {
  const [activeTab, setActiveTab] = useState('reminder');

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 overflow-auto">
        {activeTab === 'reminder' && <ReminderModule />}
        {activeTab === 'dashboard' && (
          <div className="flex-1 p-8">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Coming soon...</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="flex-1 p-8">
            <h1 className="text-3xl font-bold">Settings</h1>
            <p className="text-muted-foreground mt-2">Coming soon...</p>
          </div>
        )}
      </main>
    </div>
  );
}
