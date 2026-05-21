import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Github, Newspaper, CheckSquare, Settings, Trophy } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/github', label: 'GitHub Analytics', icon: Github },
  { path: '/competitive', label: 'Competitive', icon: Trophy },
  { path: '/news', label: 'Tech News', icon: Newspaper },
  { path: '/productivity', label: 'Productivity', icon: CheckSquare },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-[var(--border)] bg-[var(--card)] hidden md:flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">
          DevDash.
        </h2>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-500 font-medium'
                    : 'text-[var(--muted)] hover:bg-[var(--border)]/50 hover:text-[var(--text)]'
                }`
              }
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      
      <div className="p-6 border-t border-[var(--border)]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
            JD
          </div>
          <div>
            <p className="text-sm font-medium">Developer</p>
            <p className="text-xs text-[var(--muted)]">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
