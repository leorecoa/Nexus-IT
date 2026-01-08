
import React from 'react';
import { MetricCard } from '../components/MetricCard';
import { mockIncidents } from '../mockData';
import { exportToCsv } from '../utils/exportUtils';

export const Incidents: React.FC = () => {
  const p1Count = mockIncidents.filter(i => i.priority === 'P1').length;
  const investigatingCount = mockIncidents.filter(i => i.status === 'investigating').length;

  const handleExportIncidents = () => {
    exportToCsv(mockIncidents, 'nexus_incident_audit_report');
  };

  return (
    <div className="space-y-6">
      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Active P1 Alerts" value={p1Count} trend="up" change={2} icon="🚨" status="critical" />
        <MetricCard title="Mean Time Resolve" value="42m" trend="down" change={15} icon="⏱️" status="healthy" />
        <MetricCard title="Under Investigation" value={investigatingCount} trend="neutral" change={0} icon="🔍" status="warning" />
        <MetricCard title="SLA Compliance" value="98.4%" trend="up" change={0.2} icon="📜" status="healthy" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Incident List */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>📋</span> Active Incidents Queue
            </h3>
            <div className="flex gap-2">
               <button 
                onClick={handleExportIncidents}
                className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
              >
                📥 Export CSV
              </button>
              <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm">
                + Create Incident
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-200 dark:border-slate-800">
                  <th className="pb-4 font-bold">Severity</th>
                  <th className="pb-4 font-bold">Details</th>
                  <th className="pb-4 font-bold text-center">Assignee</th>
                  <th className="pb-4 font-bold text-center">Status</th>
                  <th className="pb-4 font-bold text-right">Age</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {mockIncidents.map((inc) => (
                  <tr key={inc.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-4">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${
                        inc.priority === 'P1' ? 'bg-rose-100 text-rose-600' : 
                        inc.priority === 'P2' ? 'bg-orange-100 text-orange-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {inc.priority}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="font-bold text-sm text-slate-900 dark:text-white max-w-[300px] truncate">{inc.title}</div>
                      <div className="text-[10px] text-slate-500 font-medium">Ticket: {inc.id} • SLA: {inc.slaLimit}</div>
                    </td>
                    <td className="py-4 text-center">
                      <div className="flex flex-col items-center">
                        <img src={`https://picsum.photos/32/32?random=${inc.assignee.length}`} className="w-6 h-6 rounded-full border border-slate-200 dark:border-slate-700" alt={inc.assignee} />
                        <span className="text-[10px] mt-1 text-slate-600 dark:text-slate-400">{inc.assignee}</span>
                      </div>
                    </td>
                    <td className="py-4 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                        inc.status === 'open' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' : 
                        inc.status === 'investigating' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 
                        'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}>
                        {inc.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <div className="text-xs font-mono font-bold text-slate-400">
                        {Math.floor(Math.random() * 59)}m ago
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Post-Mortem & Insights */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Resolution Timeline</h3>
            <div className="relative border-l-2 border-slate-100 dark:border-slate-800 ml-2 pl-6 space-y-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-slate-900"></div>
                <p className="text-xs font-bold dark:text-white">Resolved: Checkout API Error</p>
                <p className="text-[10px] text-slate-500">14:32 PM - Fixed by Sarah J.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-white dark:ring-slate-900"></div>
                <p className="text-xs font-bold dark:text-white">Hotfix Deployment Started</p>
                <p className="text-[10px] text-slate-500">14:15 PM - Pipeline PIP-082</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-amber-500 ring-4 ring-white dark:ring-slate-900"></div>
                <p className="text-xs font-bold dark:text-white">Root Cause Identified</p>
                <p className="text-[10px] text-slate-500">13:50 PM - Redis Cache Overflow</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-4 ring-white dark:ring-slate-900 shadow-[0_0_8px_rgba(244,63,94,0.4)]"></div>
                <p className="text-xs font-bold text-rose-500">Incident Detected (P1)</p>
                <p className="text-[10px] text-slate-500">13:30 PM - Automated Monitoring</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-2 -translate-y-2 text-6xl group-hover:scale-110 transition-transform">🤖</div>
            <h3 className="text-lg font-bold mb-2">AI Diagnosis</h3>
            <p className="text-xs text-indigo-100 mb-4 leading-relaxed">
              Based on historical patterns, current latency spikes are 84% likely caused by a pending DB schema update.
            </p>
            <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all border border-white/20 backdrop-blur-sm">
              Review Suggestion
            </button>
          </div>

          {/* New Report Generation Button for Security Audits */}
          <button 
            onClick={handleExportIncidents}
            className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            📄 Generate Security Compliance Report
          </button>
        </div>
      </div>
    </div>
  );
};
