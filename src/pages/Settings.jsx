import React from 'react';
import { Settings as SettingsIcon, Moon, Sun, Monitor, Bell } from 'lucide-react';
import { Card, CardHeader } from '../components/UI/Card';
import { useTheme } from '../context/ThemeContext';
import { Button } from '../components/UI/Button';

export function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl">
      <header>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <SettingsIcon className="text-purple-500" /> Settings
        </h1>
        <p className="text-[var(--muted)] mt-1">Configure your dashboard preferences.</p>
      </header>

      <div className="space-y-6">
        <Card>
          <CardHeader title="Appearance" subtitle="Customize how the dashboard looks" />
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[var(--bg)] rounded-lg text-[var(--muted)]">
                  {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <div>
                  <h4 className="font-medium">Theme Mode</h4>
                  <p className="text-sm text-[var(--muted)]">Switch between dark and light mode.</p>
                </div>
              </div>
              <Button onClick={toggleTheme} variant="outline" className="capitalize w-24">
                {theme} Mode
              </Button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="API Keys" subtitle="Configure external integrations" />
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">OpenWeather API Key</label>
              <input 
                type="password" 
                placeholder="Enter OpenWeather API key" 
                className="w-full px-4 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-[var(--muted)]">Used for the weather widget on the dashboard.</p>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">News API Key</label>
              <input 
                type="password" 
                placeholder="Enter News API key" 
                className="w-full px-4 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-[var(--muted)]">Used for fetching the latest technology news.</p>
            </div>

            <div className="pt-2">
              <Button>Save API Keys</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
