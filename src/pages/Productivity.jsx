import React from 'react';
import { CheckSquare } from 'lucide-react';
import { Pomodoro } from '../components/Widgets/Pomodoro';
import { TodoList } from '../components/Widgets/TodoList';
import { QuotesWidget } from '../components/Widgets/QuotesWidget';

export function Productivity() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <CheckSquare className="text-emerald-500" /> Productivity Hub
        </h1>
        <p className="text-[var(--muted)] mt-1">Manage your tasks, time, and stay motivated.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Pomodoro />
          <QuotesWidget />
        </div>
        
        <div className="lg:col-span-2 h-[600px]">
          <TodoList />
        </div>
      </div>
    </div>
  );
}
