
export type Status = 'healthy' | 'warning' | 'critical' | 'info';
export type Trend = 'up' | 'down' | 'neutral';
export type Priority = 'P1' | 'P2' | 'P3' | 'P4';

export interface MetricData {
  title: string;
  value: string | number;
  trend: Trend;
  change: number;
  status: Status;
  icon: string;
}

export interface Server {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'warning';
  cpu: number;
  memory: number;
  disk: number;
  uptime: string;
  location: string;
  tags: string[];
}

export interface Incident {
  id: string;
  title: string;
  priority: Priority;
  status: 'open' | 'investigating' | 'resolved';
  assignee: string;
  createdAt: string;
  slaLimit: string;
}

export interface SecurityThreat {
  id: string;
  source: string;
  type: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
  status: 'blocked' | 'monitored';
}

export interface Pipeline {
  id: string;
  name: string;
  status: 'success' | 'failed' | 'running' | 'approval_pending' | 'queued';
  duration: string;
  lastDeploy: string;
  environment: 'production' | 'staging' | 'dev';
  commit?: string;
  branch?: string;
  author?: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  repoUrl?: string;
  provider?: 'github' | 'gitlab' | 'bitbucket';
  currentStep?: number;
  runnerId?: string;
  artifacts?: { name: string; size: string; type: string }[];
}

export interface TestMetrics {
  total: number;
  passed: number;
  failed: number;
  skipped: number;
  coverage: number;
  avgDuration: string;
}

export interface TestTrend {
  day: string;
  coverage: number;
  passRate: number;
}
