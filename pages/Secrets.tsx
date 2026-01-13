import React, { useState } from 'react';
import { MOCK_SECRETS } from '../constants';
import { Eye, EyeOff, Copy, Plus, ShieldCheck } from 'lucide-react';

const Secrets: React.FC = () => {
  const [secrets, setSecrets] = useState(MOCK_SECRETS);

  const toggleMask = (key: string) => {
    setSecrets(prev => prev.map(s => s.key === key ? { ...s, masked: !s.masked } : s));
  };

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Secrets Vault</h1>
            <p className="text-zinc-400 text-sm mt-1">Securely manage API keys and credentials for your tools.</p>
          </div>
          <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Secret</span>
          </button>
       </div>

       <div className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl overflow-hidden">
          {secrets.map((secret, index) => (
            <div key={secret.key} className={`p-5 flex items-center justify-between group ${index !== secrets.length - 1 ? 'border-b border-white/5' : ''}`}>
               <div className="flex items-center space-x-4">
                  <div className="p-3 bg-zinc-950 rounded-lg border border-white/5">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-mono font-medium text-sm">{secret.key}</h3>
                    <p className="text-zinc-500 text-xs mt-0.5">Last accessed 2 days ago</p>
                  </div>
               </div>

               <div className="flex items-center space-x-4 flex-1 justify-end max-w-md">
                  <div className="bg-black/40 border border-white/5 rounded px-3 py-2 text-sm font-mono text-zinc-300 w-full text-center">
                     {secret.masked ? '•'.repeat(24) : secret.value}
                  </div>
                  
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => toggleMask(secret.key)}
                      className="p-2 text-zinc-500 hover:text-white transition-colors"
                    >
                      {secret.masked ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
               </div>
            </div>
          ))}
       </div>
    </div>
  );
};

export default Secrets;