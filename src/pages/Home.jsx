import React from 'react';
import { Card, CardHeader } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { WeatherWidget } from '../components/Widgets/WeatherWidget';
import { NewsWidget } from '../components/Widgets/NewsWidget';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-[var(--muted)] mt-1">Welcome back, Developer. Here's your overview.</p>
        </div>
        <div className="text-right text-sm text-[var(--muted)]">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        {/* Weather Widget */}
        <Card className="col-span-1 border-t-4 border-t-yellow-400">
          <CardHeader title="Weather" />
          <div className="h-64">
            <WeatherWidget />
          </div>
        </Card>

        {/* GitHub Quick Search */}
        <Card className="col-span-1 xl:col-span-2 border-t-4 border-t-blue-500 flex flex-col justify-center items-center text-center p-8 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
          <h2 className="text-2xl font-bold mb-2">GitHub Explorer</h2>
          <p className="text-[var(--muted)] mb-6 max-w-md">Quickly lookup any developer profile, view their stats, top languages, and recent activity.</p>
          <Link to="/github">
            <Button className="gap-2">Go to Analytics <ArrowRight size={18} /></Button>
          </Link>
        </Card>

        {/* News Widget */}
        <Card className="col-span-1 md:col-span-2 xl:col-span-2">
          <CardHeader 
            title="Latest Tech News" 
            action={
              <Link to="/news">
                <Button variant="ghost" className="text-xs">View All</Button>
              </Link>
            } 
          />
          <NewsWidget />
        </Card>

        {/* Productivity Quick Actions */}
        <Card className="col-span-1 border-t-4 border-t-emerald-500">
          <CardHeader title="Focus" />
          <div className="flex flex-col items-center justify-center h-48 space-y-4">
             <div className="text-5xl font-mono font-bold tracking-wider">
               25:00
             </div>
             <p className="text-[var(--muted)] text-sm">Pomodoro ready</p>
             <Link to="/productivity" className="w-full">
               <Button variant="outline" className="w-full">Start Focus Session</Button>
             </Link>
          </div>
        </Card>

      </div>
    </div>
  );
}
