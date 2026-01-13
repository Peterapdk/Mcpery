import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Configuration from './pages/Configuration';
import LiveGateway from './pages/LiveGateway';
import Secrets from './pages/Secrets';
import AgentProfiles from './pages/AgentProfiles';
import { StoreProvider } from './context/StoreContext';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'marketplace': return <Marketplace />;
      case 'config': return <Configuration />;
      case 'gateway': return <LiveGateway />;
      case 'secrets': return <Secrets />;
      case 'profiles': return <AgentProfiles />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-purple-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="ml-64 p-8 min-h-screen relative">
        {/* Background Gradients for Atmosphere */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[10%] w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;