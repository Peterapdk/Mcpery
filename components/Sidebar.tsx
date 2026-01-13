import React from 'react';
import { 
  LayoutDashboard, 
  Store, 
  Settings, 
  Terminal, 
  Shield, 
  Layers,
  Hexagon,
  Power,
  Bot
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'profiles', icon: Bot, label: 'Agent Profiles' },
    { id: 'marketplace', icon: Store, label: 'Protocol Market' },
    { id: 'config', icon: Settings, label: 'Configuration' },
    { id: 'secrets', icon: Shield, label: 'Secrets Vault' },
    { id: 'gateway', icon: Terminal, label: 'Live Gateway' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-[#0a0a0a] border-r border-white/5 flex flex-col z-50">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <Hexagon className="w-6 h-6 text-purple-500 mr-3" />
        <span className="font-bold text-lg tracking-wide text-white">MCP<span className="text-purple-400">blue</span></span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 space-y-1 px-3">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group ${
                isActive 
                  ? 'bg-purple-600/10 text-purple-400 border border-purple-500/20' 
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-4 h-4 mr-3 ${isActive ? 'text-purple-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Context Indicator */}
      <div className="p-4 border-t border-white/5">
        <div className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Active Context</span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="flex items-center">
            <Layers className="w-4 h-4 text-zinc-400 mr-2" />
            <span className="text-sm text-zinc-200 font-medium">Web Development</span>
          </div>
        </div>
        <div className="mt-4 flex items-center text-xs text-zinc-600 justify-center">
          <Power className="w-3 h-3 mr-1" />
          <span>System Online</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;