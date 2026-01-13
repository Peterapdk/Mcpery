import React, { useState, useEffect, useRef } from 'react';
import { AgentProfile, MCPServer, ChatMessage } from '../types';
import { fetchRegistryServers } from '../api';
import { useStore } from '../context/StoreContext';
import { Bot, Plus, Edit2, Trash2, Save, X, Check, BrainCircuit, Loader2, Play, Send, User } from 'lucide-react';

const AgentProfiles: React.FC = () => {
  const { profiles, saveProfile, deleteProfile } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editingProfile, setEditingProfile] = useState<AgentProfile | null>(null);
  
  // Available tools state
  const [availableServers, setAvailableServers] = useState<MCPServer[]>([]);
  const [isLoadingTools, setIsLoadingTools] = useState(false);

  // Chat Sandbox State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadTools = async () => {
      setIsLoadingTools(true);
      const data = await fetchRegistryServers();
      setAvailableServers(data);
      setIsLoadingTools(false);
    };
    loadTools();
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const createEmptyProfile = (): AgentProfile => ({
    id: Math.random().toString(36).substr(2, 9),
    name: '',
    description: '',
    systemPrompt: '',
    preferredServers: [],
    color: 'from-zinc-700 to-zinc-600'
  });

  const handleEdit = (profile: AgentProfile) => {
    setEditingProfile({ ...profile });
    setIsEditing(true);
  };

  const handleCreate = () => {
    setEditingProfile(createEmptyProfile());
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!editingProfile) return;
    if (!editingProfile.name) {
      alert("Please provide a name.");
      return;
    }
    
    // Assign a random color if it's new and default
    let profileToSave = { ...editingProfile };
    if (profileToSave.color === 'from-zinc-700 to-zinc-600') {
        const colors = [
          'from-purple-600 to-pink-500',
          'from-blue-600 to-cyan-500',
          'from-emerald-600 to-teal-500',
          'from-amber-600 to-orange-500'
        ];
        profileToSave.color = colors[Math.floor(Math.random() * colors.length)];
    }

    saveProfile(profileToSave);
    setIsEditing(false);
    setEditingProfile(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this profile?')) {
      deleteProfile(id);
      setIsEditing(false);
      setEditingProfile(null);
    }
  };

  const toggleServer = (serverId: string) => {
    if (!editingProfile) return;
    setEditingProfile(prev => {
      if (!prev) return null;
      const isSelected = prev.preferredServers.includes(serverId);
      return {
        ...prev,
        preferredServers: isSelected 
          ? prev.preferredServers.filter(id => id !== serverId)
          : [...prev.preferredServers, serverId]
      };
    });
  };

  // Chat Sandbox Logic
  const handleSendMessage = () => {
    if (!input.trim() || !editingProfile) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate Agent Response
    setTimeout(() => {
      const responseMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `[Simulated ${editingProfile.name}] I have analyzed your request based on my system instructions ("${editingProfile.systemPrompt.substring(0, 30)}..."). \n\nI would use the following tools: ${editingProfile.preferredServers.length > 0 ? editingProfile.preferredServers.join(', ') : 'None configured'}. \n\nHere is a mock response to "${userMsg.content}".`,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, responseMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const openChat = () => {
    setMessages([{
        id: 'init',
        role: 'assistant',
        content: `Hello! I am ${editingProfile?.name}. How can I assist you today?`,
        timestamp: Date.now()
    }]);
    setIsChatOpen(true);
  };

  // --- Render Editing Mode ---
  if (isEditing && editingProfile) {
    return (
      <div className="space-y-6 animate-fade-in h-[calc(100vh-6rem)] flex flex-col relative">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight flex items-center">
              <Bot className="w-6 h-6 mr-3 text-purple-400" />
              {profiles.find(p => p.id === editingProfile.id) ? 'Edit Profile' : 'New Profile'}
            </h1>
            <p className="text-zinc-400 text-sm mt-1">Configure your agent's personality and tools.</p>
          </div>
          <div className="flex items-center space-x-3">
             <button 
                onClick={openChat}
                className="flex items-center space-x-2 bg-zinc-800 hover:bg-zinc-700 text-emerald-400 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-emerald-500/20"
             >
                <Play className="w-4 h-4" />
                <span>Test Agent</span>
             </button>
             <button 
                onClick={() => setIsEditing(false)}
                className="flex items-center space-x-2 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
             >
                <X className="w-4 h-4" />
                <span>Cancel</span>
             </button>
             <button 
                onClick={handleSave}
                className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-purple-900/20"
             >
                <Save className="w-4 h-4" />
                <span>Save Profile</span>
             </button>
          </div>
        </div>

        {/* Editor Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
          {/* Left Column: Identity */}
          <div className="lg:col-span-2 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
            <div className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl p-6">
               <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                 <BrainCircuit className="w-5 h-5 mr-2 text-zinc-400" />
                 Core Identity
               </h3>
               
               <div className="space-y-4">
                 <div>
                   <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Profile Name</label>
                   <input 
                      type="text" 
                      value={editingProfile.name}
                      onChange={(e) => setEditingProfile({...editingProfile, name: e.target.value})}
                      placeholder="e.g., Senior DevOps Engineer"
                      className="w-full bg-zinc-950 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition-colors"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Description</label>
                   <input 
                      type="text" 
                      value={editingProfile.description}
                      onChange={(e) => setEditingProfile({...editingProfile, description: e.target.value})}
                      placeholder="A short summary of what this agent does..."
                      className="w-full bg-zinc-950 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition-colors"
                   />
                 </div>

                 <div>
                   <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">System Prompt</label>
                   <div className="relative">
                     <textarea 
                        value={editingProfile.systemPrompt}
                        onChange={(e) => setEditingProfile({...editingProfile, systemPrompt: e.target.value})}
                        placeholder="You are a helpful assistant..."
                        className="w-full h-64 bg-zinc-950 border border-white/10 rounded-lg p-4 text-sm font-mono text-zinc-300 leading-relaxed placeholder-zinc-700 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                     />
                     <div className="absolute bottom-3 right-3 text-xs text-zinc-600">
                       {editingProfile.systemPrompt.length} chars
                     </div>
                   </div>
                   <p className="text-xs text-zinc-500 mt-2">
                     Use this prompt to define the persona, tone, and constraints of the AI model.
                   </p>
                 </div>
               </div>
            </div>

            {/* Danger Zone */}
            {profiles.find(p => p.id === editingProfile.id) && (
              <div className="bg-red-900/10 border border-red-500/10 rounded-xl p-6 flex items-center justify-between">
                <div>
                   <h4 className="text-red-400 font-medium">Delete Profile</h4>
                   <p className="text-red-400/60 text-xs mt-1">Permanently remove this agent configuration.</p>
                </div>
                <button 
                  onClick={() => handleDelete(editingProfile.id)}
                  className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Tools */}
          <div className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl p-6 flex flex-col h-full overflow-hidden">
             <h3 className="text-lg font-semibold text-white mb-4">Enabled Tools</h3>
             <p className="text-xs text-zinc-400 mb-4">Select the MCP servers this agent can access.</p>
             
             {isLoadingTools ? (
                <div className="flex-1 flex items-center justify-center">
                  <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
                </div>
             ) : (
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                  {availableServers.length === 0 ? (
                    <div className="text-zinc-500 text-sm text-center py-4">No tools available to select.</div>
                  ) : (
                    availableServers.map(server => {
                    const isSelected = editingProfile.preferredServers.includes(server.id);
                    return (
                      <div 
                        key={server.id}
                        onClick={() => toggleServer(server.id)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          isSelected 
                            ? 'bg-purple-900/20 border-purple-500/50' 
                            : 'bg-zinc-950/30 border-white/5 hover:border-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              {/* Icon placeholder */}
                              <div className={`p-1.5 rounded ${isSelected ? 'bg-purple-500/20 text-purple-300' : 'bg-zinc-800 text-zinc-500'}`}>
                                  <div className="w-4 h-4 rounded-sm border-2 border-current opacity-70" />
                              </div>
                              <div className="flex-1 min-w-0">
                                  <div className={`text-sm font-medium truncate ${isSelected ? 'text-white' : 'text-zinc-400'}`}>
                                    {server.name}
                                  </div>
                                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider">{server.category}</div>
                              </div>
                            </div>
                            {isSelected && <Check className="w-4 h-4 text-purple-400 shrink-0 ml-2" />}
                        </div>
                      </div>
                    );
                  })
                  )}
                </div>
             )}
          </div>
        </div>

        {/* Chat Sandbox Modal */}
        {isChatOpen && (
          <div className="absolute inset-0 z-50 flex justify-end">
             <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsChatOpen(false)} />
             <div className="relative w-full md:w-[450px] bg-[#0a0a0a] border-l border-white/10 shadow-2xl flex flex-col h-full animate-fade-in-right">
                <div className="p-4 border-b border-white/5 flex items-center justify-between bg-zinc-900/50">
                   <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full bg-emerald-500 animate-pulse`} />
                      <span className="font-semibold text-white">Sandbox Mode</span>
                   </div>
                   <button onClick={() => setIsChatOpen(false)} className="text-zinc-400 hover:text-white">
                     <X className="w-5 h-5" />
                   </button>
                </div>
                
                {/* Chat History */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                   {messages.map(msg => (
                     <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === 'user' 
                            ? 'bg-purple-600 text-white rounded-br-none' 
                            : 'bg-zinc-800 text-zinc-200 rounded-bl-none'
                        }`}>
                          {msg.content}
                        </div>
                     </div>
                   ))}
                   {isTyping && (
                      <div className="flex justify-start">
                         <div className="bg-zinc-800 rounded-2xl rounded-bl-none px-4 py-3 flex space-x-1">
                            <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-75" />
                            <div className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce delay-150" />
                         </div>
                      </div>
                   )}
                   <div ref={chatEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/5 bg-zinc-900/30">
                   <div className="relative">
                     <input 
                       type="text" 
                       value={input}
                       onChange={(e) => setInput(e.target.value)}
                       onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                       placeholder={`Message ${editingProfile.name}...`}
                       className="w-full bg-zinc-950 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                     />
                     <button 
                       onClick={handleSendMessage}
                       className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors"
                     >
                       <Send className="w-4 h-4" />
                     </button>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    );
  }

  // --- Render Profile List ---
  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Agent Profiles</h1>
            <p className="text-zinc-400 text-sm mt-1">Create and manage personas for your AI workforce.</p>
          </div>
          <button 
            onClick={handleCreate}
            className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-purple-900/20"
          >
            <Plus className="w-4 h-4" />
            <span>Create Profile</span>
          </button>
       </div>

       {profiles.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-xl bg-white/5">
             <Bot className="w-12 h-12 mx-auto text-zinc-600 mb-4" />
             <h3 className="text-white font-medium">No Profiles Created</h3>
             <p className="text-zinc-500 text-sm mt-2 mb-6">Start by creating your first AI agent persona.</p>
             <button 
                onClick={handleCreate}
                className="inline-flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
             >
                <Plus className="w-4 h-4" />
                <span>Create Profile</span>
             </button>
          </div>
       ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profiles.map(profile => (
              <div key={profile.id} className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl p-6 group hover:border-purple-500/30 transition-all relative overflow-hidden flex flex-col h-64">
                  {/* Background gradient accent */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${profile.color} opacity-10 blur-2xl -mr-10 -mt-10 rounded-full group-hover:opacity-20 transition-opacity`} />
                  
                  <div className="flex justify-between items-start relative z-10 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${profile.color} flex items-center justify-center shadow-lg`}>
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <button 
                        onClick={() => handleEdit(profile)}
                        className="p-2 bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 hover:text-white rounded-lg transition-colors border border-white/5"
                    >
                        <Edit2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="relative z-10 mb-auto">
                    <h3 className="text-lg font-bold text-white mb-1">{profile.name}</h3>
                    <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed">{profile.description}</p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center text-xs text-zinc-500 font-medium">
                        <span className="bg-zinc-800 px-2 py-1 rounded text-zinc-300 border border-white/5">
                          {profile.preferredServers.length} Tools Enabled
                        </span>
                    </div>
                  </div>
              </div>
            ))}
            
            {/* Add New Card */}
            <button 
              onClick={handleCreate}
              className="border border-dashed border-white/10 hover:border-purple-500/50 rounded-xl p-6 flex flex-col items-center justify-center text-zinc-500 hover:text-purple-400 hover:bg-purple-900/5 transition-all group h-64"
            >
              <div className="w-12 h-12 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Plus className="w-6 h-6" />
              </div>
              <span className="text-sm font-medium">Add New Profile</span>
            </button>
        </div>
       )}
    </div>
  );
};

export default AgentProfiles;