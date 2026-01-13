import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MCPServer, AgentProfile, ContextProject, Blueprint } from '../types';
import { INITIAL_CONTEXTS, MOCK_PROFILES } from '../constants';

interface StoreContextType {
  installedServerIds: string[];
  installServer: (id: string) => void;
  uninstallServer: (id: string) => void;
  profiles: AgentProfile[];
  saveProfile: (profile: AgentProfile) => void;
  deleteProfile: (id: string) => void;
  activeContext: ContextProject;
  deployBlueprint: (blueprint: Blueprint) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // --- State Initialization with LocalStorage ---
  
  const [installedServerIds, setInstalledServerIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('mcp_installed_servers');
    return saved ? JSON.parse(saved) : ['github', 'filesystem']; // Default defaults
  });

  const [profiles, setProfiles] = useState<AgentProfile[]>(() => {
    const saved = localStorage.getItem('mcp_profiles');
    return saved ? JSON.parse(saved) : MOCK_PROFILES;
  });

  const [activeContext, setActiveContext] = useState<ContextProject>(() => {
    const saved = localStorage.getItem('mcp_active_context');
    return saved ? JSON.parse(saved) : INITIAL_CONTEXTS[0];
  });

  // --- Persistence Effects ---

  useEffect(() => {
    localStorage.setItem('mcp_installed_servers', JSON.stringify(installedServerIds));
  }, [installedServerIds]);

  useEffect(() => {
    localStorage.setItem('mcp_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('mcp_active_context', JSON.stringify(activeContext));
  }, [activeContext]);

  // --- Actions ---

  const installServer = (id: string) => {
    if (!installedServerIds.includes(id)) {
      setInstalledServerIds(prev => [...prev, id]);
    }
  };

  const uninstallServer = (id: string) => {
    setInstalledServerIds(prev => prev.filter(sid => sid !== id));
  };

  const saveProfile = (profile: AgentProfile) => {
    setProfiles(prev => {
      const exists = prev.find(p => p.id === profile.id);
      if (exists) {
        return prev.map(p => p.id === profile.id ? profile : p);
      }
      return [...prev, profile];
    });
  };

  const deleteProfile = (id: string) => {
    setProfiles(prev => prev.filter(p => p.id !== id));
  };

  const deployBlueprint = (blueprint: Blueprint) => {
    // Merge blueprint servers into installed list
    const newIds = blueprint.servers.filter(id => !installedServerIds.includes(id));
    if (newIds.length > 0) {
      setInstalledServerIds(prev => [...prev, ...newIds]);
    }
  };

  return (
    <StoreContext.Provider value={{
      installedServerIds,
      installServer,
      uninstallServer,
      profiles,
      saveProfile,
      deleteProfile,
      activeContext,
      deployBlueprint
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};