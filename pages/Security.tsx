
import React from 'react';
import { MetricCard } from '../components/MetricCard';
import { mockThreats } from '../mockData';

export const Security: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Blocked Threats (24h)" value="1,240" trend="up" change={8} icon="🛡️" status="healthy" />
        <MetricCard title="Suspicious Logins" value="14" trend="down" change={15} icon="👤" status="warning" />
        <MetricCard title="Vulnerabilities" value="3 Critical" trend="neutral" change={0} icon="⚠️" status="critical" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold mb-6">Firewall Activity Log</h3>
          <div className="space-y-4">
            {mockThreats.map((threat) => (
              <div key={threat.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${threat.severity === 'high' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                    <span className="text-lg">{threat.severity === 'high' ? '🔥' : '🛡️'}</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{threat.type}</h4>
                    <p className="text-xs text-slate-500">Source: {threat.source} • {new Date(threat.timestamp).toLocaleTimeString()}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                  threat.status === 'blocked' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {threat.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold mb-6">Compliance Status</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">GDPR Compliance</span>
                <span className="text-emerald-500 font-bold">100%</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">ISO 27001</span>
                <span className="text-indigo-500 font-bold">85%</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">SOC2 Type II</span>
                <span className="text-amber-500 font-bold">In Progress</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
          <button className="w-full mt-8 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            Generate Audit Report
          </button>
        </div>
      </div>
    </div>
  );
};
