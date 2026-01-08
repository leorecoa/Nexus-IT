
import { Server, Incident, SecurityThreat, Pipeline, TestMetrics, TestTrend } from './types';

export const mockServers: Server[] = [
  { id: 'srv-001', name: 'Web Server PROD-01', status: 'running', cpu: 45, memory: 62, disk: 40, uptime: '124d 5h', location: 'AWS us-east-1', tags: ['prod', 'web'] },
  { id: 'srv-002', name: 'Database PROD-MASTER', status: 'running', cpu: 78, memory: 85, disk: 65, uptime: '45d 12h', location: 'Azure West Europe', tags: ['prod', 'db'] },
  { id: 'srv-003', name: 'Redis Cache 01', status: 'warning', cpu: 92, memory: 40, disk: 15, uptime: '12h 15m', location: 'GCP us-central1', tags: ['prod', 'cache'] },
  { id: 'srv-004', name: 'Auth Service STG', status: 'running', cpu: 12, memory: 25, disk: 10, uptime: '5d 2h', location: 'AWS us-east-1', tags: ['stg', 'auth'] },
  { id: 'srv-005', name: 'API Gateway PROD', status: 'running', cpu: 33, memory: 55, disk: 22, uptime: '200d 8h', location: 'AWS eu-west-1', tags: ['prod', 'gateway'] },
  { id: 'srv-006', name: 'Legacy ERP', status: 'stopped', cpu: 0, memory: 0, disk: 95, uptime: '0s', location: 'On-Premise', tags: ['legacy', 'error'] },
];

export const mockIncidents: Incident[] = [
  { id: 'INC-2024-001', title: 'Latency spikes on Checkout API', priority: 'P1', status: 'investigating', assignee: 'Sarah J.', createdAt: '2024-05-20T10:30:00Z', slaLimit: '2h' },
  { id: 'INC-2024-002', title: 'SSL Certificate Expiration Warning', priority: 'P2', status: 'open', assignee: 'Mark R.', createdAt: '2024-05-20T08:15:00Z', slaLimit: '24h' },
  { id: 'INC-2024-003', title: 'Backup Failure - Secondary DB', priority: 'P3', status: 'resolved', assignee: 'Alex K.', createdAt: '2024-05-19T22:00:00Z', slaLimit: '48h' },
  { id: 'INC-2024-004', title: 'VPN Connection Issues - London Office', priority: 'P2', status: 'open', assignee: 'Sarah J.', createdAt: '2024-05-20T09:45:00Z', slaLimit: '8h' },
];

export const mockThreats: SecurityThreat[] = [
  { id: 'THR-001', source: '192.168.1.105', type: 'Brute Force Attempt', severity: 'high', timestamp: '2024-05-20T11:05:00Z', status: 'blocked' },
  { id: 'THR-002', source: '85.214.12.33', type: 'SQL Injection Pattern', severity: 'high', timestamp: '2024-05-20T10:55:00Z', status: 'blocked' },
  { id: 'THR-003', source: '44.22.1.99', type: 'Port Scanning', severity: 'medium', timestamp: '2024-05-20T10:30:00Z', status: 'monitored' },
];

export const mockPipelines: Pipeline[] = [
  { 
    id: 'PIP-001', 
    name: 'Microservices Deployment', 
    status: 'success', 
    duration: '4m 32s', 
    lastDeploy: '20 mins ago', 
    environment: 'production',
    commit: 'a8f2c3e',
    branch: 'main',
    author: 'Sarah J.',
    provider: 'github',
    repoUrl: 'https://github.com/nexus-it/core-api',
    artifacts: [
      { name: 'build_v2.4.2.zip', size: '42MB', type: 'archive' },
      { name: 'test_results.xml', size: '1.2MB', type: 'report' }
    ]
  },
  { 
    id: 'PIP-002', 
    name: 'Mobile App CI', 
    status: 'running', 
    duration: '2m 10s', 
    lastDeploy: 'Just now', 
    environment: 'staging',
    commit: 'b9d1e4f',
    branch: 'feature/dark-mode',
    author: 'Mark R.',
    provider: 'gitlab',
    repoUrl: 'https://gitlab.com/nexus-it/mobile-ios'
  },
  { 
    id: 'PIP-003', 
    name: 'Infrastructure as Code', 
    status: 'failed', 
    duration: '1m 15s', 
    lastDeploy: '2 hours ago', 
    environment: 'production',
    commit: 'f2c3d4e',
    branch: 'main',
    author: 'Alex K.',
    provider: 'github',
    repoUrl: 'https://github.com/nexus-it/terraform-infra'
  },
  { 
    id: 'PIP-004', 
    name: 'User Auth Module', 
    status: 'success', 
    duration: '3m 45s', 
    lastDeploy: '5 hours ago', 
    environment: 'dev',
    commit: 'e1d2c3b',
    branch: 'hotfix/oauth-bug',
    author: 'Sarah J.',
    provider: 'github',
    repoUrl: 'https://github.com/nexus-it/auth-service',
    artifacts: [{ name: 'auth_bundle.js', size: '840KB', type: 'executable' }]
  },
  { 
    id: 'PIP-005', 
    name: 'Data Pipeline ETL', 
    status: 'success', 
    duration: '12m 10s', 
    lastDeploy: '1 day ago', 
    environment: 'production',
    commit: 'd4b5a6c',
    branch: 'main',
    author: 'Mark R.',
    provider: 'bitbucket',
    repoUrl: 'https://bitbucket.org/nexus-it/etl-workers',
    artifacts: [{ name: 'etl_logs.log', size: '15MB', type: 'log' }]
  },
];

export const mockTestMetrics: TestMetrics = {
  total: 2450,
  passed: 2412,
  failed: 8,
  skipped: 30,
  coverage: 84.5,
  avgDuration: '1m 20s'
};

export const mockTestTrend: TestTrend[] = [
  { day: 'Mon', coverage: 82.1, passRate: 98.5 },
  { day: 'Tue', coverage: 82.3, passRate: 99.1 },
  { day: 'Wed', coverage: 83.5, passRate: 97.8 },
  { day: 'Thu', coverage: 84.1, passRate: 99.5 },
  { day: 'Fri', coverage: 84.5, passRate: 98.2 },
  { day: 'Sat', coverage: 84.5, passRate: 100 },
  { day: 'Sun', coverage: 84.5, passRate: 99.8 },
];

export const chartData = [
  { time: '00:00', cpu: 32, mem: 55, net: 200 },
  { time: '04:00', cpu: 25, mem: 52, net: 150 },
  { time: '08:00', cpu: 45, mem: 60, net: 800 },
  { time: '12:00', cpu: 85, mem: 78, net: 1200 },
  { time: '16:00', cpu: 65, mem: 72, net: 950 },
  { time: '20:00', cpu: 40, mem: 65, net: 400 },
  { time: '23:59', cpu: 35, mem: 58, net: 250 },
];

export const deploymentHistory = [
  { day: 'Mon', success: 12, failed: 1 },
  { day: 'Tue', success: 18, failed: 2 },
  { day: 'Wed', success: 15, failed: 0 },
  { day: 'Thu', success: 22, failed: 3 },
  { day: 'Fri', success: 30, failed: 5 },
  { day: 'Sat', success: 8, failed: 0 },
  { day: 'Sun', success: 5, failed: 1 },
];
