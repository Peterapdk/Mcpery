import React, { useState, useEffect, useRef } from 'react';
import { MOCK_LOGS } from '../constants';
import { LogEntry } from '../types';
import { Play, Pause, Trash2, Search, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const LiveGateway: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>(MOCK_LOGS);
  const [isPaused, setIsPaused] = useState(false);
  const [filter, setFilter] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  // Auto-scroll unless paused
  useEffect(() => {
    if (!isPaused && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isPaused]);

  // Simulate incoming traffic
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      const methods = ['tools/list', 'resources/read', 'prompts/get', 'ping'];
      const newLog: LogEntry = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString().split('T')[1].slice(0, 12),
        direction: Math.random() > 0.5 ? 'in' : 'out',
        method: methods[Math.floor(Math.random() * methods.length)],
        status: 'success',
        latency: Math.floor(Math.random() * 100)
      };
      setLogs(prev => [...prev.slice(-49), newLog]); // Keep last 50
    }, 2500);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col animate-fade-in">
       <div className="flex items-center justify-between mb-4">
         <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-3"/>
              Live Gateway
            </h1>
         </div>
         <div className="flex items-center space-x-2">
            <button 
              onClick={() => setIsPaused(!isPaused)}
              className={`p-2 rounded-lg border border-white/10 transition-colors ${isPaused ? 'bg-amber-500/10 text-amber-400' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => setLogs([])}
              className="p-2 rounded-lg border border-white/10 bg-zinc-800 text-zinc-400 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
         </div>
       </div>

       {/* Toolbar */}
       <div className="bg-zinc-900 border border-white/5 rounded-t-xl p-3 flex items-center gap-3">
          <Search className="w-4 h-4 text-zinc-500 ml-2" />
          <input 
            type="text" 
            placeholder="Filter by method..." 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-transparent border-none text-sm text-white placeholder-zinc-600 focus:outline-none w-full font-mono"
          />
       </div>

       {/* Terminal Window */}
       <div className="flex-1 bg-black border border-t-0 border-white/5 rounded-b-xl overflow-hidden font-mono text-sm relative">
          <div className="absolute inset-0 overflow-y-auto p-4 space-y-1">
             {logs.filter(l => l.method.includes(filter)).map((log) => (
               <div key={log.id} className="grid grid-cols-12 gap-4 hover:bg-white/5 p-1 rounded transition-colors group">
                 <div className="col-span-2 text-zinc-500 text-xs">{log.timestamp}</div>
                 <div className="col-span-1 flex justify-center">
                    {log.direction === 'in' ? (
                      <ArrowDownLeft className="w-4 h-4 text-purple-400" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                    )}
                 </div>
                 <div className="col-span-7 break-all">
                    <span className={log.direction === 'in' ? 'text-purple-300' : 'text-emerald-300'}>{log.method}</span>
                    <span className="text-zinc-600 mx-2">ID: {log.id.slice(0,4)}</span>
                 </div>
                 <div className="col-span-2 text-right">
                    {log.status === 'error' ? (
                      <span className="text-red-500 text-xs px-1.5 py-0.5 bg-red-500/10 rounded">Error</span>
                    ) : (
                      <span className="text-zinc-500 text-xs">{log.latency}ms</span>
                    )}
                 </div>
                 
                 {/* Detail expansion placeholder */}
                 <div className="hidden group-hover:block col-span-12 pl-16 text-xs text-zinc-500">
                    jsonrpc: "2.0"
                 </div>
               </div>
             ))}
             <div ref={endRef} />
          </div>
       </div>
    </div>
  );
};

export default LiveGateway;