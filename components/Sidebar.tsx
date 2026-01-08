
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '../store';

const navItems = [
  { label: 'Dashboard', path: '/', icon: '📊' },
  { label: 'Monitoring', path: '/monitoring', icon: '🖥️' },
  { label: 'Incidents', path: '/incidents', icon: '🚨' },
  { label: 'Security', path: '/security', icon: '🛡️' },
  { label: 'Capacity', path: '/capacity', icon: '📈' },
  { label: 'Automation', path: '/automation', icon: '⚙️' },
  { label: 'Settings', path: '/settings', icon: '🔧' },
];

export const Sidebar: React.FC = () => {
  const { isSidebarOpen, isDarkMode } = useAppStore();
  const location = useLocation();

  return (
    <aside 
      className={`
        ${isSidebarOpen ? 'w-64' : 'w-20'} 
        transition-all duration-300 ease-in-out
        bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800
        flex flex-col z-30
      `}
    >
      <div className="p-4 flex items-center gap-3 border-b border-slate-200 dark:border-slate-800">
        <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shrink-0">
          N
        </div>
        {isSidebarOpen && <span className="font-bold text-xl tracking-tight dark:text-white">Nexus IT</span>}
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-4 px-3 py-2.5 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 font-semibold' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}
              `}
            >
              <span className="text-xl shrink-0">{item.icon}</span>
              {isSidebarOpen && <span className="text-sm">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        {isSidebarOpen ? (
          <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            <img src="https://picsum.photos/40/40?random=1" className="w-10 h-10 rounded-full border-2 border-indigo-500" alt="Profile" />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate dark:text-white">Admin User</p>
              <p className="text-xs text-slate-500 truncate">admin@nexus-it.io</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <img src="https://picsum.photos/40/40?random=1" className="w-10 h-10 rounded-full border-2 border-indigo-500" alt="Profile" />
          </div>
        )}
      </div>
    </aside>
  );
};
