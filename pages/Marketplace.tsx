import React, { useState, useMemo, useEffect } from 'react';
import { BLUEPRINTS } from '../constants';
import { fetchRegistryServers } from '../api';
import { MCPServer } from '../types';
import { useStore } from '../context/StoreContext';
import * as Icons from 'lucide-react';
import { Download, Check, Box, Layers, Search, Filter, ArrowUpDown, Loader2, Zap } from 'lucide-react';

// Helper to dynamically render Lucide icons
const IconRenderer = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (Icons as any)[name] || Icons.Box;
  return <Icon className={className} />;
};

const Marketplace: React.FC = () => {
  const { installedServerIds, installServer, deployBlueprint } = useStore();
  const [activeTab, setActiveTab] = useState<'servers' | 'blueprints'>('servers');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'name' | 'recent'>('popular');
  
  // Data State
  const [servers, setServers] = useState<MCPServer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const data = await fetchRegistryServers(search); 
      setServers(data);
      setIsLoading(false);
    };
    loadData();
  }, []); // Run once on mount

  const categories = useMemo(() => {
    const unique = new Set(servers.map(s => s.category));
    return ['all', ...Array.from(unique)];
  }, [servers]);

  const filteredServers = useMemo(() => {
    return servers.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.description.toLowerCase().includes(search.toLowerCase()) ||
                          s.packageName.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || s.category === categoryFilter;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === 'popular') return (b.downloads || 0) - (a.downloads || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [search, categoryFilter, sortBy, servers]);

  const filteredBlueprints = useMemo(() => {
    return BLUEPRINTS.filter(b => 
      b.name.toLowerCase().includes(search.toLowerCase()) || 
      b.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // Handle deploying a blueprint
  const handleDeploy = (bp: typeof BLUEPRINTS[0]) => {
    deployBlueprint(bp);
    // Switch to servers tab to show installed result
    setActiveTab('servers');
    setSearch(''); 
    // Show a little feedback (in a real app, a toast)
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Protocol Marketplace</h1>
          <p className="text-zinc-400 text-sm mt-1">Discover and install official MCP servers and community skills.</p>
        </div>
        
        {/* Tab Switcher */}
        <div className="flex items-center space-x-3 bg-zinc-900/50 backdrop-blur border border-white/5 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('servers')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'servers' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            Servers
          </button>
          <button 
            onClick={() => setActiveTab('blueprints')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === 'blueprints' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            Blueprints
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder={`Search ${activeTab === 'servers' ? 'servers, packages' : 'blueprints'}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900/50 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
          />
        </div>

        {activeTab === 'servers' && (
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
            <div className="flex items-center space-x-2 bg-zinc-900/50 border border-white/5 rounded-xl px-3 h-[46px] shrink-0">
              <Filter className="w-4 h-4 text-zinc-500" />
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-transparent text-sm text-zinc-300 focus:outline-none cursor-pointer capitalize"
              >
                 {categories.map(c => (
                   <option key={c} value={c}>{c}</option>
                 ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2 bg-zinc-900/50 border border-white/5 rounded-xl px-3 h-[46px] shrink-0">
              <ArrowUpDown className="w-4 h-4 text-zinc-500" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-sm text-zinc-300 focus:outline-none cursor-pointer"
              >
                 <option value="popular">Most Popular</option>
                 <option value="name">Name (A-Z)</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Content Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-purple-500 animate-spin mb-4" />
          <p className="text-zinc-500 text-sm">Fetching registry data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeTab === 'servers' ? (
            filteredServers.length > 0 ? (
              filteredServers.map((server) => {
                const isInstalled = installedServerIds.includes(server.id);
                return (
                <div key={server.id} className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl p-5 hover:border-purple-500/30 transition-colors group flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-zinc-950 rounded-lg border border-white/5 group-hover:border-purple-500/20 transition-colors">
                      <IconRenderer name={server.icon} className="w-6 h-6 text-zinc-300 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <div className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider 
                      ${server.category === 'dev' ? 'bg-blue-500/10 text-blue-400' : 
                        server.category === 'data' ? 'bg-emerald-500/10 text-emerald-400' :
                        server.category === 'ai' ? 'bg-purple-500/10 text-purple-400' :
                        'bg-zinc-500/10 text-zinc-400'}`}>
                      {server.category}
                    </div>
                  </div>
                  
                  <div className="mb-auto">
                    <h3 className="text-white font-semibold flex items-center">
                      {server.name}
                      {isInstalled && <span className="ml-2 w-1.5 h-1.5 rounded-full bg-emerald-500" title="Active"></span>}
                    </h3>
                    <div className="text-[10px] text-zinc-500 font-mono mb-2 truncate" title={server.packageName}>{server.packageName}</div>
                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">{server.description}</p>
                  </div>
                  
                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-xs text-zinc-500">
                      <span className="font-mono">v{server.version}</span>
                      {server.downloads > 0 && (
                        <span className="flex items-center" title="Downloads">
                          <Download className="w-3 h-3 mr-1" />
                          {server.downloads}
                        </span>
                      )}
                    </div>
                    
                    <button 
                      onClick={() => !isInstalled && installServer(server.id)}
                      disabled={isInstalled}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isInstalled 
                          ? 'bg-emerald-500/10 text-emerald-400 cursor-default' 
                          : 'bg-white/5 hover:bg-white/10 text-white'
                      }`}
                    >
                      {isInstalled ? (
                         <>
                          <Check className="w-3 h-3" />
                          <span>Installed</span>
                         </>
                      ) : (
                        <>
                          <Download className="w-3 h-3" />
                          <span>Install</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )})
            ) : (
              <div className="col-span-full py-12 text-center text-zinc-500">
                <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No servers found matching "{search}"</p>
              </div>
            )
          ) : (
            filteredBlueprints.length > 0 ? (
              filteredBlueprints.map((bp) => (
              <div key={bp.id} className="bg-gradient-to-b from-purple-900/10 to-zinc-900/50 backdrop-blur border border-purple-500/10 rounded-xl p-5 hover:border-purple-500/30 transition-colors relative overflow-hidden flex flex-col h-full">
                 {/* Blueprint Card Content */}
                 <div className="absolute top-0 right-0 p-10 bg-purple-500/5 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none"></div>
                 <div className="flex items-center space-x-3 mb-3">
                   <div className="p-2 bg-purple-500/20 rounded-lg">
                     <IconRenderer name={bp.icon} className="w-5 h-5 text-purple-400" />
                   </div>
                   <h3 className="text-white font-semibold">{bp.name}</h3>
                 </div>
                 <p className="text-zinc-400 text-xs mb-4 flex-1">{bp.description}</p>
                 
                 <div className="flex flex-wrap gap-2 mb-6">
                   {bp.servers.map(sid => (
                     <span key={sid} className="px-1.5 py-0.5 bg-black/40 rounded text-[10px] text-zinc-400 font-mono border border-white/5">
                       {sid}
                     </span>
                   ))}
                 </div>

                 <button 
                    onClick={() => handleDeploy(bp)}
                    className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-lg shadow-lg shadow-purple-900/20 transition-all flex items-center justify-center"
                 >
                   <Zap className="w-3 h-3 mr-2" />
                   Deploy Blueprint
                 </button>
              </div>
            ))
            ) : (
               <div className="col-span-full py-12 text-center text-zinc-500">
                <Layers className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No blueprints found matching "{search}"</p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default Marketplace;