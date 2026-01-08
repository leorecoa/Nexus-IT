
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Monitoring } from './pages/Monitoring';
import { Incidents } from './pages/Incidents';
import { Security } from './pages/Security';
import { Capacity } from './pages/Capacity';
import { Automation } from './pages/Automation';

// Placeholder pages for structural completeness
const Placeholder: React.FC<{ name: string }> = ({ name }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
    <div className="text-6xl mb-4">⚙️</div>
    <h2 className="text-2xl font-bold">{name} Page</h2>
    <p>This module is currently being optimized for real-time telemetry.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/security" element={<Security />} />
          <Route path="/capacity" element={<Capacity />} />
          <Route path="/automation" element={<Automation />} />
          <Route path="/settings" element={<Placeholder name="Settings" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
