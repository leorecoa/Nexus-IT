
import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAppStore } from '../store';

export const Header: React.FC = () => {
  const { toggleSidebar, isDarkMode, toggleDarkMode, activeEnvironment, setActiveEnvironment } = useAppStore();
  const location = useLocation();

  const getBreadcrumb = () => {
    const path = location.pathname.substring(1);
    if (!path) return 'Dashboard Overview';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-20">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400"
        >
          ☰
        </button>
        <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-2" />
        <div>
          <h1 className="text-sm font-medium text-slate-500 dark:text-slate-400">Pages /</h1>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">{getBreadcrumb()}</h2>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <select 
          value={activeEnvironment}
          onChange={(e) => setActiveEnvironment(e.target.value)}
          className="hidden md:block bg-slate-100 dark:bg-slate-800 border-none rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 cursor-pointer"
        >
          <option>All Environments</option>
          <option>Production</option>
          <option>Staging</option>
          <option>Development</option>
        </select>

        <button 
          onClick={toggleDarkMode}
          className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
          title="Toggle Theme"
        >
          {isDarkMode ? '🌞' : '🌙'}
        </button>

        <div className="relative group">
          <button className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
            🔔
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};
