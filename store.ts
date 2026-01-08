
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Pipeline } from './types';
import { mockPipelines } from './mockData';

interface AppState {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  activeEnvironment: string;
  setActiveEnvironment: (env: string) => void;
  isEditMode: boolean;
  toggleEditMode: () => void;
  dashboardLayout: any[];
  setDashboardLayout: (layout: any[]) => void;
  pipelines: Pipeline[];
  setPipelines: (pipelines: Pipeline[]) => void;
  addPipeline: (pipeline: Pipeline) => void;
  updatePipeline: (id: string, updates: Partial<Pipeline>) => void;
  userRole: 'OWNER' | 'DEVELOPER' | 'VIEWER';
  setUserRole: (role: 'OWNER' | 'DEVELOPER' | 'VIEWER') => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
      toggleDarkMode: () => set((state) => {
        const newVal = !state.isDarkMode;
        if (newVal) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
        return { isDarkMode: newVal };
      }),
      isSidebarOpen: true,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      activeEnvironment: 'All Environments',
      setActiveEnvironment: (env) => set({ activeEnvironment: env }),
      isEditMode: false,
      toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),
      dashboardLayout: [
        { i: 'metric-1', x: 0, y: 0, w: 3, h: 2 },
        { i: 'metric-2', x: 3, y: 0, w: 3, h: 2 },
        { i: 'metric-3', x: 6, y: 0, w: 3, h: 2 },
        { i: 'metric-4', x: 9, y: 0, w: 3, h: 2 },
        { i: 'perf-chart', x: 0, y: 2, w: 7, h: 7 },
        { i: 'incidents', x: 7, y: 2, w: 5, h: 7 },
        { i: 'nodes', x: 0, y: 9, w: 12, h: 8 },
      ],
      setDashboardLayout: (layout) => set({ dashboardLayout: layout }),
      pipelines: mockPipelines,
      setPipelines: (pipelines) => set({ pipelines }),
      addPipeline: (pipeline) => set((state) => ({ pipelines: [pipeline, ...state.pipelines] })),
      updatePipeline: (id, updates) => set((state) => ({
        pipelines: state.pipelines.map(p => p.id === id ? { ...p, ...updates } : p)
      })),
      userRole: 'OWNER',
      setUserRole: (role) => set({ userRole: role }),
    }),
    {
      name: 'nexus-it-storage-v2',
      partialize: (state) => ({ 
        isDarkMode: state.isDarkMode, 
        dashboardLayout: state.dashboardLayout,
        pipelines: state.pipelines,
        userRole: state.userRole
      }),
    }
  )
);
