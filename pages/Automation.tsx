
import React, { useState, useMemo, useEffect } from 'react';
import { MetricCard } from '../components/MetricCard';
import { useAppStore } from '../store';
import { Pipeline } from '../types';
import { exportToCsv } from '../utils/exportUtils';

const pipelineStages = [
  { id: 's1', name: 'Env Setup', icon: '🏗️', log: '[INFO] Provisioning build agent...\n[INFO] Exporting ENV vars\n[SUCCESS] Agent ready.', x: 0, y: 1 },
  { id: 's2', name: 'Fetch Deps', icon: '📦', log: '[INFO] npm install --frozen-lockfile\n[INFO] Integrity check passed.', x: 1, y: 1 },
  { id: 's3', name: 'Lint & Test', icon: '🧪', log: '[INFO] No linting errors found.\n[INFO] Jest: 142 tests passed.', x: 2, y: 0 },
  { id: 's4', name: 'Security Scan', icon: '🛡️', log: '[INFO] Snyk scan: starting...\n[ERROR] EXIT 1: Vulnerability CVE-2024-1234 found in lib-xyz.', x: 2, y: 2 },
  { id: 's5', name: 'Docker Build', icon: '🐳', log: '[INFO] docker build -t nexus-api:latest .\n[INFO] Layer caching applied.', x: 3, y: 1 },
  { id: 's6', name: 'Cloud Deploy', icon: '🚀', log: '[INFO] Deployment rolling out to cloud cluster.', x: 4, y: 1 },
];

const connections = [
  { from: 's1', to: 's2' },
  { from: 's2', to: 's3' },
  { from: 's2', to: 's4' },
  { from: 's3', to: 's5' },
  { from: 's4', to: 's5' },
  { from: 's5', to: 's6' },
];

const RUNNERS_COUNT = 4;

export const Automation: React.FC = () => {
  const { activeEnvironment, pipelines, addPipeline, updatePipeline, userRole } = useAppStore();
  const [selectedLogId, setSelectedLogId] = useState<string>(pipelines[0]?.id || '');
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'graph'>('graph');
  const [isTriggerModalOpen, setIsTriggerModalOpen] = useState(false);
  const [isWebhookPanelOpen, setIsWebhookPanelOpen] = useState(false);
  const [triggerConfig, setTriggerConfig] = useState({ branch: 'main', env: 'production', repo: 'core-api' });
  
  const toggleStep = (id: string) => {
    setExpandedStep(prev => prev === id ? null : id);
  };

  const runners = useMemo(() => {
    const list = [];
    for (let i = 1; i <= RUNNERS_COUNT; i++) {
      const runnerId = `Runner-${i.toString().padStart(2, '0')}`;
      const activePipe = pipelines.find(p => p.runnerId === runnerId && p.status === 'running');
      list.push({
        id: runnerId,
        status: activePipe ? 'busy' : 'idle',
        pipelineId: activePipe?.id || null,
        load: activePipe ? 60 + Math.random() * 30 : 2 + Math.random() * 5
      });
    }
    return list;
  }, [pipelines]);

  const filteredPipelines = useMemo(() => {
    if (activeEnvironment === 'All Environments') return pipelines;
    const envMap: Record<string, string> = { 'Production': 'production', 'Staging': 'staging', 'Development': 'dev' };
    return pipelines.filter(p => p.environment === envMap[activeEnvironment]);
  }, [activeEnvironment, pipelines]);

  const selectedPipeline = useMemo(() => 
    filteredPipelines.find(p => p.id === selectedLogId) || filteredPipelines[0], 
  [filteredPipelines, selectedLogId]);

  const triggerPipeline = (config: typeof triggerConfig, isExternal = false) => {
    const idleRunner = runners.find(r => r.status === 'idle');
    const newId = `PIP-${Math.floor(Math.random() * 900) + 100}`;
    
    const newPipe: Pipeline = {
      id: newId,
      name: `${isExternal ? 'Webhook' : 'Manual'}: ${config.repo}`,
      status: idleRunner ? 'running' : 'queued',
      duration: '0s',
      lastDeploy: 'Just now',
      environment: config.env as any,
      commit: Math.random().toString(16).substring(2, 8),
      branch: config.branch,
      author: isExternal ? 'github-actions[bot]' : 'Admin User',
      provider: 'github',
      repoUrl: `https://github.com/nexus-it/${config.repo}`,
      currentStep: idleRunner ? 0 : undefined,
      runnerId: idleRunner ? idleRunner.id : undefined
    };

    addPipeline(newPipe);
    setSelectedLogId(newId);
  };

  const handleRetry = (id: string) => {
    const idleRunner = runners.find(r => r.status === 'idle');
    updatePipeline(id, { 
      status: idleRunner ? 'running' : 'queued', 
      runnerId: idleRunner?.id, 
      currentStep: 0,
      rejectionReason: undefined 
    });
  };

  const handleApprove = () => {
    if (userRole !== 'OWNER') {
       alert('🔒 ACCESS DENIED: Only Owners can approve production releases.');
       return;
    }
    if (selectedPipeline?.status === 'approval_pending') {
      const idleRunner = runners.find(r => r.status === 'idle');
      updatePipeline(selectedPipeline.id, { 
        status: 'running', 
        approvedBy: 'Admin User', 
        approvedAt: new Date().toLocaleTimeString(),
        currentStep: 5,
        runnerId: selectedPipeline.runnerId || idleRunner?.id
      });
    }
  };

  const handleReject = () => {
    if (selectedPipeline?.status === 'approval_pending') {
      updatePipeline(selectedPipeline.id, { 
        status: 'failed', 
        rejectionReason: 'Governance rejection: Manual override by operator.',
        currentStep: undefined,
        runnerId: undefined
      });
    }
  };

  // Main Orchestration Loop
  useEffect(() => {
    const interval = setInterval(() => {
      const activePipelines = pipelines.filter(p => p.status === 'running');
      
      activePipelines.forEach(pipe => {
        const currentStep = pipe.currentStep ?? 0;
        const isProd = pipe.environment === 'production';

        // Stochastic Failure Logic (10% chance at critical build stages)
        const isFailureStage = currentStep === 2 || currentStep === 4;
        if (isFailureStage && Math.random() < 0.1) {
          updatePipeline(pipe.id, { 
            status: 'failed', 
            rejectionReason: 'Stochastic environment flake / Build exit 1.',
            runnerId: undefined 
          });
          return;
        }

        if (isProd && currentStep === 5 && !pipe.approvedBy) {
          updatePipeline(pipe.id, { status: 'approval_pending', runnerId: undefined });
        } else if (currentStep < pipelineStages.length - 1) {
          updatePipeline(pipe.id, { currentStep: currentStep + 1 });
        } else {
          updatePipeline(pipe.id, { 
            status: 'success', 
            duration: '4m 12s', 
            currentStep: undefined, 
            runnerId: undefined 
          });
          
          // Pull next from queue
          const nextQueued = pipelines.find(p => p.status === 'queued');
          if (nextQueued && pipe.runnerId) {
            updatePipeline(nextQueued.id, { status: 'running', runnerId: pipe.runnerId, currentStep: 0 });
          }
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [pipelines, updatePipeline]);

  return (
    <div className="space-y-6 relative pb-20">
      {/* Simulation/Webhook Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 z-50 transform transition-transform duration-300 shadow-2xl ${isWebhookPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold">📡 Webhook Simulator</h3>
            <button onClick={() => setIsWebhookPanelOpen(false)} className="text-slate-400">✕</button>
          </div>
          <div className="flex-1 space-y-6 overflow-y-auto">
             <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                <p className="text-[10px] font-black uppercase text-indigo-500 mb-2 tracking-widest">Incoming Payload (JSON)</p>
                <pre className="text-[9px] font-mono text-indigo-600 dark:text-indigo-400 overflow-x-auto">
{`{
  "event": "push",
  "ref": "refs/heads/main",
  "repository": {
    "name": "nexus-core",
    "owner": "nexus-it"
  },
  "sender": "github-actions[bot]"
}`}
                </pre>
             </div>
             <div className="space-y-3">
                <p className="text-xs font-bold text-slate-500">Manual Webhook Ping:</p>
                <button 
                  onClick={() => triggerPipeline({ repo: 'core-api', branch: 'main', env: 'production' }, true)}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20 hover:scale-[1.02] transition-transform"
                >
                  Post GH Push (Prod)
                </button>
                <button 
                  onClick={() => triggerPipeline({ repo: 'dashboard-ui', branch: 'develop', env: 'dev' }, true)}
                  className="w-full py-3 border border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Post GL Push (Dev)
                </button>
             </div>
          </div>
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
             <p className="text-[10px] text-slate-400 italic">This simulates an external POST request to the dashboard's API endpoints.</p>
          </div>
        </div>
      </div>

      {/* Trigger Modal */}
      {isTriggerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold dark:text-white">🚀 Provision Pipeline</h3>
              <button onClick={() => setIsTriggerModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <div className="p-6 space-y-4">
               <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Repository</label>
                 <select value={triggerConfig.repo} onChange={e => setTriggerConfig({...triggerConfig, repo: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                   <option value="core-api">nexus-it/core-api</option>
                   <option value="auth-service">nexus-it/auth-service</option>
                   <option value="dashboard-ui">nexus-it/dashboard-ui</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deploy Environment</label>
                 <div className="grid grid-cols-3 gap-2">
                   {['dev', 'staging', 'production'].map(env => (
                     <button key={env} onClick={() => setTriggerConfig({...triggerConfig, env: env as any})} className={`py-2 text-[10px] font-black uppercase rounded-xl border transition-all ${triggerConfig.env === env ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'}`}>
                       {env}
                     </button>
                   ))}
                 </div>
               </div>
            </div>
            <div className="p-6"><button onClick={() => { triggerPipeline(triggerConfig); setIsTriggerModalOpen(false); }} className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">Launch Workflow</button></div>
          </div>
        </div>
      )}

      {/* Header with Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
         <div>
            <h2 className="text-3xl font-black tracking-tight dark:text-white">Orchestration Center</h2>
            <p className="text-slate-500 text-sm mt-1">Global fleet of build runners and automated release gates.</p>
         </div>
         <div className="flex items-center gap-3">
            <button onClick={() => setIsWebhookPanelOpen(true)} className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all flex items-center gap-2">
               <span>📡</span> Incoming Webhooks
            </button>
            <button onClick={() => setIsTriggerModalOpen(true)} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-600/25 hover:bg-indigo-700 transition-all">
               Run Pipeline
            </button>
         </div>
      </div>

      {/* Runner Cloud Fleet Section */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex justify-between items-center mb-6">
           <h3 className="text-sm font-black uppercase text-slate-400 tracking-widest">Cloud Runner Monitor</h3>
           <div className="flex gap-4">
              <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> CLUSTER OK</span>
           </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
           {runners.map(runner => (
             <div key={runner.id} className={`p-4 rounded-2xl border transition-all h-28 flex flex-col justify-between ${runner.status === 'busy' ? 'bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-200 dark:border-indigo-800' : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 opacity-60'}`}>
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${runner.status === 'busy' ? 'bg-indigo-500 animate-pulse' : 'bg-slate-400'}`}></div>
                      <span className="text-[10px] font-black text-slate-500 uppercase">{runner.id}</span>
                   </div>
                   <span className="text-[9px] font-black text-slate-400 uppercase">{Math.round(runner.load)}% CPU</span>
                </div>
                {runner.status === 'busy' ? (
                   <div>
                      <p className="text-[10px] font-bold text-indigo-600 truncate mb-1">{runner.pipelineId}</p>
                      <div className="h-1.5 w-full bg-indigo-200 dark:bg-indigo-900 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 animate-progressBar"></div>
                      </div>
                   </div>
                ) : <span className="text-[10px] text-slate-400 italic">Idle. Awaiting tasks...</span>}
             </div>
           ))}
        </div>
      </div>

      {/* DAG Visualization Area */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm min-h-[500px]">
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-4">
              <h3 className="text-xl font-bold">Execution Workflow (DAG)</h3>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                 <button onClick={() => setViewMode('list')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600' : 'text-slate-500'}`}>List</button>
                 <button onClick={() => setViewMode('graph')} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all ${viewMode === 'graph' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600' : 'text-slate-500'}`}>Graph</button>
              </div>
           </div>
           <div className="flex gap-3">
              {selectedPipeline?.status === 'failed' && (
                <button onClick={() => handleRetry(selectedPipeline.id)} className="px-4 py-2 bg-rose-100 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-200 transition-all flex items-center gap-2">
                  <span>🔄</span> Re-run Pipeline
                </button>
              )}
              {selectedPipeline?.repoUrl && (
                 <a href={selectedPipeline.repoUrl} target="_blank" className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all flex items-center gap-2">
                    <span>🔗</span> View Git Repo
                 </a>
              )}
           </div>
        </div>

        {selectedPipeline?.status === 'approval_pending' && (
          <div className="mb-8 p-6 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 animate-fadeIn shadow-lg shadow-amber-500/5">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-amber-100 animate-pulse">🔒</div>
              <div>
                <h4 className="text-sm font-black text-amber-800 dark:text-amber-400 uppercase tracking-widest">Compliance Verification Gate</h4>
                <p className="text-xs text-amber-700/70 dark:text-amber-500/80">Approval required by <strong>Owner</strong> role for <strong>Prod</strong> rollout of {selectedPipeline.id}.</p>
              </div>
            </div>
            <div className="flex gap-3">
               <button onClick={handleReject} className="px-6 py-2.5 border border-rose-300 text-rose-600 rounded-xl text-xs font-black hover:bg-rose-50 transition-all">REJECT</button>
               <button onClick={handleApprove} className="px-8 py-3.5 bg-emerald-600 text-white rounded-2xl text-xs font-black shadow-xl shadow-emerald-600/20 hover:scale-[1.02] active:scale-95 transition-all">APPROVE DEPLOY</button>
            </div>
          </div>
        )}

        <div className="relative overflow-auto p-8 bg-slate-50/50 dark:bg-slate-800/20 rounded-[2.5rem] border border-dashed border-slate-200 dark:border-slate-800 min-h-[450px]">
           {viewMode === 'graph' ? (
             <div className="relative w-[1100px] h-[400px] mx-auto scale-90 sm:scale-100 origin-center">
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 dark:opacity-40">
                  <defs>
                     <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orientation="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
                     </marker>
                  </defs>
                  {connections.map((conn, i) => {
                     const from = pipelineStages.find(s => s.id === conn.from)!;
                     const to = pipelineStages.find(s => s.id === conn.to)!;
                     const startX = from.x * 220 + 150;
                     const startY = from.y * 140 + 75;
                     const endX = to.x * 220 + 50;
                     const endY = to.y * 140 + 75;
                     return <path key={i} d={`M ${startX} ${startY} C ${startX + 40} ${startY}, ${endX - 40} ${endY}, ${endX} ${endY}`} fill="none" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrowhead)" className="text-slate-400" />;
                  })}
               </svg>
               {pipelineStages.map((stage, index) => {
                  const isActive = (selectedPipeline?.status === 'running' && selectedPipeline.currentStep === index);
                  const isDone = (selectedPipeline?.status === 'success' || (selectedPipeline?.status === 'running' && (selectedPipeline.currentStep ?? -1) > index) || (selectedPipeline?.status === 'approval_pending' && index < 5));
                  const isPendingGate = selectedPipeline?.status === 'approval_pending' && index === 5;
                  const isError = selectedPipeline?.status === 'failed' && (selectedPipeline.rejectionReason && (index >= 2));

                  return (
                    <div key={stage.id} className="absolute" style={{ left: `${stage.x * 220}px`, top: `${stage.y * 140}px`, width: '200px' }}>
                       <button onClick={() => toggleStep(stage.id)} className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${isActive ? 'bg-indigo-600 border-indigo-400 text-white shadow-xl shadow-indigo-500/30 scale-105 z-20' : isPendingGate ? 'bg-amber-100 border-amber-400 animate-pulse' : isDone ? 'bg-white dark:bg-slate-900 border-emerald-500 shadow-sm' : isError ? 'bg-rose-50 dark:bg-rose-950 border-rose-500 text-rose-900 dark:text-rose-400' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-60'}`}>
                          <div className="flex justify-between items-start mb-2">
                             <span className="text-xl">{stage.icon}</span>
                             <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black ${isActive ? 'bg-white text-indigo-600 animate-spin' : isDone ? 'bg-emerald-500 text-white' : isError ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                                {isDone ? '✓' : isError ? '✕' : '●'}
                             </div>
                          </div>
                          <h4 className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">{stage.name}</h4>
                          <p className="text-[9px] opacity-60">{isActive ? 'In Progress' : isError ? 'Terminated' : isDone ? 'Validated' : 'Queued'}</p>
                       </button>
                       {expandedStep === stage.id && (
                         <div className="absolute top-full left-0 mt-4 w-[340px] z-50 bg-slate-950 p-5 rounded-2xl border border-slate-800 shadow-2xl animate-slideDown ring-1 ring-white/5">
                            <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2">
                               <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Logs for {selectedLogId}</span>
                               <button onClick={(e) => { e.stopPropagation(); setExpandedStep(null); }} className="text-slate-400 hover:text-white transition-colors">✕</button>
                            </div>
                            <pre className={`text-[9px] font-mono leading-relaxed overflow-x-auto h-32 custom-scrollbar ${isError ? 'text-rose-400' : 'text-emerald-400'}`}>{stage.log}</pre>
                         </div>
                       )}
                    </div>
                  );
               })}
             </div>
           ) : (
             <div className="max-w-2xl mx-auto space-y-3">
                {pipelineStages.map((stage, index) => {
                   const isActive = (selectedPipeline?.status === 'running' && selectedPipeline.currentStep === index);
                   const isDone = (selectedPipeline?.status === 'success' || (selectedPipeline?.status === 'running' && (selectedPipeline.currentStep ?? -1) > index));
                   return (
                     <div key={stage.id} className={`p-5 rounded-2xl border transition-all flex items-center justify-between ${isActive ? 'bg-indigo-50 dark:bg-indigo-900/10 border-indigo-200' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'}`}>
                        <div className="flex items-center gap-4">
                           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm ${isDone ? 'bg-emerald-100 text-emerald-600' : isActive ? 'bg-indigo-600 text-white animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
                              {isDone ? '✓' : stage.icon}
                           </div>
                           <div>
                              <h4 className="text-sm font-black dark:text-white">{stage.name}</h4>
                              <p className="text-[11px] text-slate-500">{isActive ? 'Node process active...' : isDone ? 'Phase verified' : 'Waiting for dependencies'}</p>
                           </div>
                        </div>
                        {isActive && <div className="w-32 h-2 bg-indigo-100 dark:bg-indigo-900 rounded-full overflow-hidden"><div className="h-full bg-indigo-600 animate-progressBar"></div></div>}
                     </div>
                   );
                })}
             </div>
           )}
        </div>
      </div>

      {/* Persistence Table */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
         <div className="flex justify-between items-center mb-6">
            <div>
               <h3 className="text-lg font-bold">Execution History</h3>
               <p className="text-xs text-slate-500 font-medium">Full audit trail of all manual and webhook triggers.</p>
            </div>
            <button onClick={() => exportToCsv(filteredPipelines, 'pipeline_full_audit')} className="text-xs font-bold text-indigo-500 flex items-center gap-2 hover:underline">
               <span>📥</span> Export Compliance Log
            </button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-200 dark:border-slate-800">
                     <th className="pb-4">Execution ID</th>
                     <th className="pb-4">Status</th>
                     <th className="pb-4">Source / Machine</th>
                     <th className="pb-4">Environment</th>
                     <th className="pb-4 text-right">Run Time</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredPipelines.map(pipe => (
                     <tr key={pipe.id} onClick={() => setSelectedLogId(pipe.id)} className={`cursor-pointer group transition-all ${selectedLogId === pipe.id ? 'bg-indigo-50/50 dark:bg-indigo-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/30'}`}>
                        <td className="py-5">
                           <div className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">{pipe.id}</div>
                           <div className="text-[9px] text-slate-400 font-bold uppercase">{pipe.name.split(':')[0]}</div>
                        </td>
                        <td className="py-5">
                           <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border ${
                              pipe.status === 'success' ? 'bg-emerald-100 text-emerald-600 border-emerald-200' : 
                              pipe.status === 'approval_pending' ? 'bg-amber-100 text-amber-600 border-amber-200 animate-pulse' : 
                              pipe.status === 'failed' ? 'bg-rose-100 text-rose-600 border-rose-200' :
                              pipe.status === 'queued' ? 'bg-slate-100 text-slate-600 border-slate-200' :
                              'bg-blue-100 text-blue-600 border-blue-200 animate-pulse'
                           }`}>{pipe.status.replace('_', ' ')}</span>
                        </td>
                        <td className="py-5">
                           <div className="flex flex-col">
                              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{pipe.author}</span>
                              <span className="text-[9px] text-slate-400 font-mono italic">{pipe.runnerId || '---'}</span>
                           </div>
                        </td>
                        <td className="py-5">
                           <span className={`text-[9px] px-2 py-0.5 rounded-full uppercase font-black tracking-widest ${
                              pipe.environment === 'production' ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/20' : 'bg-slate-100 text-slate-500 dark:bg-slate-800/20'
                           }`}>{pipe.environment}</span>
                        </td>
                        <td className="py-5 text-right font-mono text-xs text-slate-500 font-bold">{pipe.duration}</td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>

      <style>{`
        @keyframes progressBar { 0% { width: 0%; } 100% { width: 100%; } }
        .animate-progressBar { animation: progressBar 3s linear infinite; }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out; }
        .animate-slideDown { animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};
