import React, { useState } from 'react';
import { Save, FileJson, Sliders, Sparkles, AlertCircle } from 'lucide-react';
import { INITIAL_CONTEXTS } from '../constants';

const Configuration: React.FC = () => {
  const [mode, setMode] = useState<'ui' | 'json'>('ui');
  const [activeContext, setActiveContext] = useState(INITIAL_CONTEXTS[0]);
  const [jsonContent, setJsonContent] = useState(JSON.stringify(activeContext, null, 2));

  const handleSave = () => {
    // Mock save
    alert('Configuration saved to mcp-config.json');
  };

  return (
    <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col animate-fade-in">
      <div className="flex items-center justify-between shrink-0">
         <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Configuration</h1>
          <p className="text-zinc-400 text-sm mt-1">Manage environment variables and server settings.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="bg-zinc-900/50 p-1 rounded-lg border border-white/5 flex">
             <button 
                onClick={() => setMode('ui')}
                className={`p-2 rounded-md transition-colors ${mode === 'ui' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'}`}
             >
                <Sliders className="w-4 h-4" />
             </button>
             <button 
                onClick={() => setMode('json')}
                className={`p-2 rounded-md transition-colors ${mode === 'json' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'}`}
             >
                <FileJson className="w-4 h-4" />
             </button>
          </div>
          <button 
            onClick={handleSave}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-emerald-900/20"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl overflow-hidden flex flex-col">
        {mode === 'json' ? (
          <div className="flex-1 relative">
             <div className="absolute top-0 left-0 w-8 h-full bg-zinc-950/50 border-r border-white/5 flex flex-col items-center pt-4 text-xs text-zinc-600 font-mono select-none">
               {Array.from({ length: 20 }).map((_, i) => <div key={i} className="mb-[2px]">{i+1}</div>)}
             </div>
             <textarea 
                className="w-full h-full bg-transparent text-sm font-mono text-zinc-300 p-4 pl-12 resize-none focus:outline-none"
                value={jsonContent}
                onChange={(e) => setJsonContent(e.target.value)}
                spellCheck={false}
             />
          </div>
        ) : (
          <div className="p-8 max-w-4xl">
            {/* Context Selector */}
            <div className="mb-8">
               <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Active Context</label>
               <select 
                className="w-full bg-zinc-950 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                value={activeContext.id}
                onChange={(e) => {
                  const ctx = INITIAL_CONTEXTS.find(c => c.id === e.target.value);
                  if (ctx) {
                    setActiveContext(ctx);
                    setJsonContent(JSON.stringify(ctx, null, 2));
                  }
                }}
               >
                 {INITIAL_CONTEXTS.map(ctx => <option key={ctx.id} value={ctx.id}>{ctx.name}</option>)}
               </select>
            </div>

            {/* Env Vars */}
            <div className="mb-8">
               <div className="flex items-center justify-between mb-4">
                 <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider">Environment Variables</label>
                 <button className="text-xs text-purple-400 hover:text-purple-300 font-medium">+ Add Variable</button>
               </div>
               
               <div className="space-y-3">
                  {Object.entries(activeContext.env).map(([key, val]) => (
                    <div key={key} className="flex gap-4">
                       <input 
                          type="text" 
                          value={key} 
                          className="flex-1 bg-zinc-950/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-zinc-300 font-mono focus:border-purple-500/50 focus:outline-none"
                       />
                       <input 
                          type="text" 
                          value={val} 
                          className="flex-1 bg-zinc-950/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-purple-500/50 focus:outline-none"
                       />
                    </div>
                  ))}
               </div>
            </div>

            {/* AI Optimization Hint */}
            <div className="bg-purple-900/10 border border-purple-500/20 rounded-lg p-4 flex items-start space-x-3">
               <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
               <div>
                  <h4 className="text-sm font-medium text-purple-200">AI Optimization Available</h4>
                  <p className="text-xs text-purple-300/70 mt-1">
                    Gemini can analyze your server configuration and suggest optimizations for better latency and resource usage.
                  </p>
                  <button className="mt-2 text-xs bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded transition-colors">
                    Analyze Config
                  </button>
               </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="flex items-center text-xs text-amber-500/80 bg-amber-900/10 border border-amber-500/10 p-3 rounded-lg">
         <AlertCircle className="w-4 h-4 mr-2" />
         Changes to configuration require a server restart to take effect.
      </div>
    </div>
  );
};

export default Configuration;