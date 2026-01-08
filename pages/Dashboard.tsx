
import React from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MetricCard } from '../components/MetricCard';
import { chartData, mockIncidents, mockServers } from '../mockData';
import { useAppStore } from '../store';

const ResponsiveGridLayout = WidthProvider(Responsive);

export const Dashboard: React.FC = () => {
  const { isEditMode, toggleEditMode, dashboardLayout, setDashboardLayout } = useAppStore();

  const onLayoutChange = (currentLayout: any) => {
    if (isEditMode) {
      setDashboardLayout(currentLayout);
    }
  };

  const widgetClass = (id: string) => `
    bg-white dark:bg-slate-900 rounded-2xl border 
    ${isEditMode ? 'border-indigo-500/50 border-dashed ring-2 ring-indigo-500/10' : 'border-slate-200 dark:border-slate-800'} 
    shadow-sm overflow-hidden flex flex-col group
  `;

  return (
    <div className="space-y-6">
      {/* Dashboard Toolbar */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-xl font-bold dark:text-white">Live Operations</h2>
          <p className="text-xs text-slate-500">Real-time infrastructure health and telemetry</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={toggleEditMode}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              isEditMode 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
            }`}
          >
            {isEditMode ? '💾 Save Layout' : '🛠️ Edit Layout'}
          </button>
        </div>
      </div>

      <ResponsiveGridLayout
        className="layout"
        layouts={{ lg: dashboardLayout }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        rowHeight={50}
        draggableHandle=".drag-handle"
        isDraggable={isEditMode}
        isResizable={isEditMode}
        onLayoutChange={onLayoutChange}
        margin={[24, 24]}
      >
        {/* Metric Cards */}
        <div key="metric-1" className={widgetClass('metric-1')}>
          {isEditMode && <div className="drag-handle absolute inset-x-0 top-0 h-6 cursor-move flex justify-center items-center text-slate-300">⠿</div>}
          <div className="p-0 h-full"><MetricCard title="Active Servers" value="24/26" trend="up" change={2.5} icon="🖥️" status="healthy" /></div>
        </div>
        <div key="metric-2" className={widgetClass('metric-2')}>
          {isEditMode && <div className="drag-handle absolute inset-x-0 top-0 h-6 cursor-move flex justify-center items-center text-slate-300">⠿</div>}
          <div className="p-0 h-full"><MetricCard title="System Load" value="42%" trend="down" change={12} icon="⚡" status="info" /></div>
        </div>
        <div key="metric-3" className={widgetClass('metric-3')}>
          {isEditMode && <div className="drag-handle absolute inset-x-0 top-0 h-6 cursor-move flex justify-center items-center text-slate-300">⠿</div>}
          <div className="p-0 h-full"><MetricCard title="Active Incidents" value="12" trend="up" change={5} icon="🚨" status="warning" /></div>
        </div>
        <div key="metric-4" className={widgetClass('metric-4')}>
          {isEditMode && <div className="drag-handle absolute inset-x-0 top-0 h-6 cursor-move flex justify-center items-center text-slate-300">⠿</div>}
          <div className="p-0 h-full"><MetricCard title="Uptime (24h)" value="99.98%" trend="neutral" change={0} icon="⏱️" status="healthy" /></div>
        </div>

        {/* Charts and Tables */}
        <div key="perf-chart" className={widgetClass('perf-chart')}>
          {isEditMode && <div className="drag-handle absolute inset-x-0 top-0 h-6 cursor-move flex justify-center items-center text-slate-300">⠿</div>}
          <div className="p-6 h-full flex flex-col">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span>📈</span> Infrastructure Performance
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#cbd5e1" opacity={0.2} />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="cpu" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorCpu)" />
                  <Area type="monotone" dataKey="mem" stroke="#ec4899" strokeWidth={3} fillOpacity={0} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div key="incidents" className={widgetClass('incidents')}>
          {isEditMode && <div className="drag-handle absolute inset-x-0 top-0 h-6 cursor-move flex justify-center items-center text-slate-300">⠿</div>}
          <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <span>🚨</span> Critical Incidents
              </h3>
              <button className="text-sm text-indigo-500 font-medium hover:underline">View All</button>
            </div>
            <div className="space-y-4 overflow-y-auto flex-1 custom-scrollbar">
              {mockIncidents.slice(0, 5).map((inc) => (
                <div key={inc.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all cursor-pointer">
                  <div className="flex gap-4 min-w-0">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                      inc.priority === 'P1' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {inc.priority}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold truncate pr-2">{inc.title}</h4>
                      <p className="text-xs text-slate-500">{inc.id} • {inc.assignee}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold ${
                      inc.status === 'open' ? 'bg-indigo-100 text-indigo-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {inc.status}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">SLA: {inc.slaLimit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div key="nodes" className={widgetClass('nodes')}>
          {isEditMode && <div className="drag-handle absolute inset-x-0 top-0 h-6 cursor-move flex justify-center items-center text-slate-300">⠿</div>}
          <div className="p-6 h-full flex flex-col">
            <h3 className="text-lg font-bold mb-6">Live Infrastructure Nodes</h3>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left min-w-[600px]">
                <thead className="sticky top-0 bg-white dark:bg-slate-900 z-10">
                  <tr className="text-xs text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                    <th className="pb-4 font-semibold">Instance Name</th>
                    <th className="pb-4 font-semibold">Status</th>
                    <th className="pb-4 font-semibold text-center">CPU</th>
                    <th className="pb-4 font-semibold text-center">Memory</th>
                    <th className="pb-4 font-semibold">Region</th>
                    <th className="pb-4 font-semibold">Uptime</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {mockServers.map((srv) => (
                    <tr key={srv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-4">
                        <div className="font-semibold text-sm">{srv.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{srv.id}</div>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                          srv.status === 'running' ? 'bg-emerald-100 text-emerald-700' : srv.status === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${srv.status === 'running' ? 'bg-emerald-500' : srv.status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'}`}></span>
                          {srv.status}
                        </span>
                      </td>
                      <td className="py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-xs font-bold">{srv.cpu}%</span>
                          <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-1">
                            <div className={`h-full rounded-full ${srv.cpu > 80 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${srv.cpu}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-xs font-bold">{srv.memory}%</span>
                          <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-1">
                            <div className={`h-full rounded-full ${srv.memory > 80 ? 'bg-rose-500' : 'bg-pink-500'}`} style={{ width: `${srv.memory}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-slate-500">{srv.location}</td>
                      <td className="py-4 text-sm font-mono text-slate-400">{srv.uptime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </ResponsiveGridLayout>
    </div>
  );
};
