export interface MCPServer {
  id: string;
  name: string;
  packageName: string; // npm package name
  description: string;
  icon: string; // Lucide icon name or url
  status: 'active' | 'inactive' | 'error';
  version: string;
  category: 'dev' | 'data' | 'utility' | 'productivity' | 'ai';
  downloads: number; // For popularity sorting
}

export interface ContextProject {
  id: string;
  name: string;
  icon: string;
  active: boolean;
  servers: string[]; // IDs of installed servers
  env: Record<string, string>;
}

export interface Blueprint {
  id: string;
  name: string;
  description: string;
  icon: string;
  servers: string[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  direction: 'in' | 'out';
  method: string;
  params?: any;
  result?: any;
  error?: any;
  latency?: number;
  status: 'success' | 'error' | 'pending';
}

export interface Secret {
  key: string;
  value: string;
  masked: boolean;
}

export interface AgentProfile {
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
  preferredServers: string[];
  color: string; // Tailwind gradient classes e.g. "from-blue-500 to-cyan-500"
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}