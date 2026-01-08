
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';
import { MetricCard } from '../components/MetricCard';

const capacityData = [
  { month: 'Jan', utilized: 4000, projected: 4400 },
  { month: 'Feb', utilized: 4500, projected: 4800 },
  { month: 'Mar', utilized: 5100, projected: 5500 },
  { month: 'Apr', utilized: 5800, projected: 6100 },
  { month: 'May', utilized: 6400, projected: 6900 },
  { month: 'Jun', utilized: 6900, projected: 7500 },
  { month: 'Jul', utilized: 0, projected: 8200 },
  { month: 'Aug', utilized: 0, projected: 8900 },
];

export const Capacity: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Est. Monthly Cost" value="$14,250" trend="up" change={5.2} icon="💰" status="info" />
        <MetricCard title="Resource Headroom" value="32%" trend="down" change={1.5} icon="🚀" status="healthy" />
        <MetricCard title="Zombie Assets" value="12 Nodes" trend="neutral" change={0} icon="🧟" status="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth Projection */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm min-w-0">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <span>📈</span> Infrastructure Growth Projection
          </h3>
          <div className="h-[300px] w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={capacityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.1} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="utilized" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} name="Actual Usage" />
                <Line type="monotone" dataKey="projected" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Projected Growth" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Analysis per Environment */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm min-w-0">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <span>💸</span> Cloud Spending Distribution
          </h3>
          <div className="h-[300px] w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { env: 'Prod', compute: 8000, storage: 2000, network: 1200 },
                { env: 'Staging', compute: 3000, storage: 800, network: 400 },
                { env: 'Dev', compute: 1500, storage: 400, network: 200 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.1} />
                <XAxis dataKey="env" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="compute" stackId="a" fill="#4f46e5" radius={[0, 0, 0, 0]} name="Compute" />
                <Bar dataKey="storage" stackId="a" fill="#06b6d4" radius={[0, 0, 0, 0]} name="Storage" />
                <Bar dataKey="network" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} name="Network" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recommendation Section */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="text-xl font-bold mb-6">Optimization Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-800">
            <span className="text-2xl mb-2 block">💡</span>
            <h4 className="font-bold text-emerald-800 dark:text-emerald-400 text-sm mb-1">Instance Downsizing</h4>
            <p className="text-xs text-emerald-600 dark:text-emerald-500/80 leading-relaxed">
              3 instances in Staging are consistently below 10% CPU. Downsizing could save <strong>$140/mo</strong>.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-800">
            <span className="text-2xl mb-2 block">📅</span>
            <h4 className="font-bold text-indigo-800 dark:text-indigo-400 text-sm mb-1">Reserved Instances</h4>
            <p className="text-xs text-indigo-600 dark:text-indigo-500/80 leading-relaxed">
              Purchase RIs for the 4 core database nodes. Estimated annual savings: <strong>$3,200</strong>.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-800">
            <span className="text-2xl mb-2 block">📦</span>
            <h4 className="font-bold text-amber-800 dark:text-amber-400 text-sm mb-1">Snapshot Cleanup</h4>
            <p className="text-xs text-amber-600 dark:text-amber-500/80 leading-relaxed">
              42 snapshots older than 90 days detected. Deletion would free <strong>1.4 TB</strong> of storage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
