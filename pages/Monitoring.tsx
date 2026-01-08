
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MetricCard } from '../components/MetricCard';
import { mockServers, chartData } from '../mockData';

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#6366f1'];

export const Monitoring: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'running' | 'warning' | 'stopped'>('all');

  const filteredServers = mockServers.filter(s => filter === 'all' || s.status === filter);
  
  const stats = {
    total: mockServers.length,
    running: mockServers.filter(s => s.status === 'running').length,
    warning: mockServers.filter(s => s.status === 'warning').length,
    stopped: mockServers.filter(s => s.status === 'stopped').length,
  };

  const pieData = [
    { name: 'Healthy', value: stats.running },
    { name: 'Warning', value: stats.warning },
    { name: 'Critical', value: stats.stopped },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Total Nodes" value={stats.total} trend="neutral" change={0} icon="🖥️" status="info" />
        <MetricCard title="Healthy" value={stats.running} trend="up" change={5} icon="✅" status="healthy" />
        <MetricCard title="Warnings" value={stats.warning} trend="down" change={2} icon="⚠️" status="warning" />
        <MetricCard title="Offline" value={stats.stopped} trend="up" change={1} icon="🛑" status="critical" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cluster Health Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm min-w-0">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <span>📊</span> Cluster Health Distribution
          </h3>
          <div className="h-[250px] w-full min-h-[250px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                  <span className="text-slate-500 dark:text-slate-400">{d.name}</span>
                </div>
                <span className="font-bold">{d.value} Nodes</span>
              </div>
            ))}
          </div>
        </div>

        {/* Global Latency Trend */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm min-w-0">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <span>🌐</span> Global Network Latency (ms)
          </h3>
          <div className="h-[300px] w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.1} />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="net" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorNet)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Server Grid */}
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h3 className="text-xl font-bold dark:text-white">Infrastructure Nodes</h3>
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {(['all', 'running', 'warning', 'stopped'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filter === t 
                    ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' 
                    : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServers.map((srv) => (
            <div key={srv.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/50 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                    srv.status === 'running' ? 'bg-emerald-50 text-emerald-500' :
                    srv.status === 'warning' ? 'bg-amber-50 text-amber-500' : 'bg-rose-50 text-rose-500'
                  }`}>
                    {srv.tags.includes('db') ? '🗄️' : srv.tags.includes('web') ? '🌐' : '⚙️'}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors">{srv.name}</h4>
                    <p className="text-[10px] text-slate-500 font-mono uppercase">{srv.id} • {srv.location}</p>
                  </div>
                </div>
                <span className={`w-2.5 h-2.5 rounded-full ${
                  srv.status === 'running' ? 'bg-emerald-500 animate-pulse' :
                  srv.status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
                }`}></span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">CPU</div>
                  <div className="text-sm font-bold">{srv.cpu}%</div>
                  <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-1">
                    <div className={`h-full rounded-full ${srv.cpu > 80 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${srv.cpu}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">RAM</div>
                  <div className="text-sm font-bold">{srv.memory}%</div>
                  <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-1">
                    <div className={`h-full rounded-full ${srv.memory > 80 ? 'bg-rose-500' : 'bg-pink-500'}`} style={{ width: `${srv.memory}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">Disk</div>
                  <div className="text-sm font-bold">{srv.disk}%</div>
                  <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-1">
                    <div className={`h-full rounded-full ${srv.disk > 80 ? 'bg-rose-500' : 'bg-amber-500'}`} style={{ width: `${srv.disk}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex gap-1">
                  {srv.tags.map(tag => (
                    <span key={tag} className="text-[9px] px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded font-bold uppercase">{tag}</span>
                  ))}
                </div>
                <button className="text-[10px] font-bold text-indigo-500 hover:text-indigo-600 uppercase tracking-wider">Details →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
