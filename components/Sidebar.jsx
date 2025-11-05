'use client';

import { useState } from 'react';
import { Bell, Settings, LayoutDashboard } from 'lucide-react';
import { cn } from '@/components/lib/utils';

const navigationItems = [
  {
    id: 'reminder',
    label: 'Reminder',
    icon: Bell,
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    disabled: true,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    disabled: true,
  },
];

export default function Sidebar({ activeTab, onTabChange }) {
  return (
    <aside className="w-64 border-r border-border bg-card h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold tracking-tight">A Day</h1>
        <p className="text-sm text-muted-foreground mt-1">The pocket suite that powers up your day.</p>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isDisabled = item.disabled;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => !isDisabled && onTabChange(item.id)}
                  disabled={isDisabled}
                  className={cn(
                    "group w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive && "bg-accent text-accent-foreground shadow-sm scale-[1.02]",
                    !isActive && !isDisabled && "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground hover:scale-[1.02] hover:shadow-sm",
                    isDisabled && "text-muted-foreground/50 cursor-not-allowed opacity-60"
                  )}
                >
                  <Icon className={cn(
                    "h-5 w-5 transition-transform duration-200 transition-colors",
                    !isActive && !isDisabled && "group-hover:scale-110 group-hover:text-gray-300"
                  )} />
                  <span>{item.label}</span>
                  {isDisabled && (
                    <span className="ml-auto text-xs bg-muted px-2 py-0.5 rounded">Soon</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-border">
        <div className="text-xs text-muted-foreground">
          <p>Version 1.0.0</p>
        </div>
      </div>
    </aside>
  );
}
