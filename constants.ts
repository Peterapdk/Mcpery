import { MCPServer, ContextProject, Blueprint, LogEntry, Secret, AgentProfile } from './types';

// Empty arrays as we now fetch real data
export const AVAILABLE_SERVERS: MCPServer[] = [];

export const INITIAL_CONTEXTS: ContextProject[] = [
  { 
    id: 'ctx-1', 
    name: 'Web Development', 
    icon: 'Code', 
    active: true, 
    servers: ['github', 'filesystem'], // Default installed
    env: { NODE_ENV: 'development' }
  },
];

export const INITIAL_BLUEPRINTS: Blueprint[] = [
  { 
    id: 'bp-1', 
    name: 'Fullstack Orchestrator', 
    description: 'Complete setup for React/Node/Postgres development with Git integration.', 
    icon: 'Layers',
    servers: ['github', 'postgres', 'filesystem', 'fetch'] 
  },
  { 
    id: 'bp-2', 
    name: 'Research Assistant', 
    description: 'Tools for searching the web, archiving pages, and building a knowledge graph.', 
    icon: 'Brain',
    servers: ['brave-search', 'memory', 'fetch', 'filesystem'] 
  },
  { 
    id: 'bp-3', 
    name: 'DevOps Monitor', 
    description: 'Monitor system health, error logs, and repository status.', 
    icon: 'Activity',
    servers: ['sentry', 'github', 'slack'] 
  },
  { 
    id: 'bp-4', 
    name: 'Local Data Analyst', 
    description: 'Secure local database analysis without data leaving your machine.', 
    icon: 'Database',
    servers: ['sqlite', 'filesystem', 'sequential-thinking'] 
  },
];

export const BLUEPRINTS: Blueprint[] = INITIAL_BLUEPRINTS;

export const MOCK_LOGS: LogEntry[] = [
  { id: 'log-1', timestamp: '10:42:01.230', direction: 'in', method: 'tools/list', params: {}, status: 'success', latency: 45 },
  { id: 'log-2', timestamp: '10:42:05.100', direction: 'out', method: 'tools/call', params: { name: 'github_create_issue', args: { title: 'Fix bug' } }, status: 'success', latency: 120 },
];

export const MOCK_SECRETS: Secret[] = [
  { key: 'OPENAI_API_KEY', value: 'sk-xxxxxxxxxxxxxxxxxxxx', masked: true },
];

export const MOCK_PROFILES: AgentProfile[] = [
  {
    id: 'prof-default',
    name: 'General Assistant',
    description: 'A helpful assistant with access to standard utilities.',
    systemPrompt: 'You are a helpful assistant.',
    preferredServers: ['filesystem', 'fetch'],
    color: 'from-blue-600 to-cyan-500'
  }
];