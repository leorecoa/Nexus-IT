
import React from 'react';
import { Status, Trend } from '../types';

interface MetricCardProps {
  title: string;
  value: string | number;
  trend: Trend;
  change: number;
  icon: string;
  status: Status;
}

const statusColors = {
  healthy: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10',
  warning: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10',
  critical: 'text-rose-500 bg-rose-50 dark:bg-rose-500/10',
  info: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-500/10',
};

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, trend, change, icon, status }) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl ${statusColors[status]}`}>
          <span className="text-2xl">{icon}</span>
        </div>
        <div className={`flex items-center gap-1 text-sm font-semibold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
          {trend === 'up' ? '↑' : '↓'} {change}%
        </div>
      </div>
      <div>
        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</h3>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
};
