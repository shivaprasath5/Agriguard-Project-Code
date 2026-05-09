
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import HistoryLogs from './components/HistoryLogs';
import HelpCenter from './components/HelpCenter';
import ResultModal from './components/ResultModal';
import { LeafScan } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'scanner' | 'logs' | 'help'>('dashboard');
  const [scans, setScans] = useState<LeafScan[]>([]);
  const [selectedScan, setSelectedScan] = useState<LeafScan | null>(null);

  // Load sample data or from localStorage if you were building a production app
  useEffect(() => {
    const saved = localStorage.getItem('agriGuard_scans');
    if (saved) {
      try {
        setScans(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse scans", e);
      }
    }
  }, []);

  const handleScanComplete = (newScan: LeafScan) => {
    const updatedScans = [newScan, ...scans];
    setScans(updatedScans);
    localStorage.setItem('agriGuard_scans', JSON.stringify(updatedScans));
    setSelectedScan(newScan);
  };

  const handleHelpRequestedFromModal = () => {
    setSelectedScan(null);
    setActiveTab('help');
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard scans={scans} />}
      {activeTab === 'scanner' && <Scanner onScanComplete={handleScanComplete} />}
      {activeTab === 'logs' && <HistoryLogs scans={scans} onSelectScan={setSelectedScan} />}
      {activeTab === 'help' && <HelpCenter />}

      {selectedScan && (
        <ResultModal 
          scan={selectedScan} 
          onClose={() => setSelectedScan(null)} 
          onHelpRequested={handleHelpRequestedFromModal}
        />
      )}

      {/* Global CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
        .animate-zoomIn { animation: zoomIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
      `}</style>
    </Layout>
  );
};

export default App;
