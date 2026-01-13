import { MCPServer } from './types';

// Fallback data in case of API issues (CORS, Offline) to ensure the UI shows real examples
const FALLBACK_SERVERS: MCPServer[] = [
  {
    id: 'github',
    name: 'GitHub',
    packageName: '@modelcontextprotocol/server-github',
    description: 'The official MCP server for the GitHub API, enabling file operations, repository management, and issue tracking.',
    icon: 'Github',
    status: 'inactive',
    version: '0.6.0',
    category: 'dev',
    downloads: 150000
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    packageName: '@modelcontextprotocol/server-postgres',
    description: 'Read-only database inspection and querying capabilities for PostgreSQL databases.',
    icon: 'Database',
    status: 'inactive',
    version: '0.5.1',
    category: 'data',
    downloads: 85000
  },
  {
    id: 'filesystem',
    name: 'FileSystem',
    packageName: '@modelcontextprotocol/server-filesystem',
    description: 'Secure access to the local file system with configurable allowed directories.',
    icon: 'HardDrive',
    status: 'inactive',
    version: '0.6.0',
    category: 'utility',
    downloads: 200000
  },
  {
    id: 'brave-search',
    name: 'Brave Search',
    packageName: '@modelcontextprotocol/server-brave-search',
    description: 'Web search capabilities using the Brave Search API for grounding model responses.',
    icon: 'Search',
    status: 'inactive',
    version: '0.4.1',
    category: 'utility',
    downloads: 60000
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    packageName: '@modelcontextprotocol/server-sqlite',
    description: 'Lightweight database interaction for local SQLite files.',
    icon: 'Database',
    status: 'inactive',
    version: '0.3.0',
    category: 'data',
    downloads: 45000
  },
  {
    id: 'slack',
    name: 'Slack',
    packageName: '@modelcontextprotocol/server-slack',
    description: 'Integration with Slack for reading messages and channel management.',
    icon: 'MessageSquare',
    status: 'inactive',
    version: '0.2.1',
    category: 'productivity',
    downloads: 30000
  },
  {
    id: 'memory',
    name: 'Memory',
    packageName: '@modelcontextprotocol/server-memory',
    description: 'A knowledge graph-based memory system for persistent context across sessions.',
    icon: 'Brain',
    status: 'inactive',
    version: '0.1.0',
    category: 'ai',
    downloads: 25000
  },
  {
    id: 'fetch',
    name: 'Fetch',
    packageName: '@modelcontextprotocol/server-fetch',
    description: 'A simple utility to fetch and extract content from URLs.',
    icon: 'DownloadCloud',
    status: 'inactive',
    version: '0.1.2',
    category: 'utility',
    downloads: 40000
  },
  {
    id: 'google-maps',
    name: 'Google Maps',
    packageName: '@modelcontextprotocol/server-google-maps',
    description: 'Location services and place details via Google Maps.',
    icon: 'Map',
    status: 'inactive',
    version: '0.1.0',
    category: 'utility',
    downloads: 15000
  },
  {
    id: 'sentry',
    name: 'Sentry',
    packageName: '@modelcontextprotocol/server-sentry',
    description: 'Access Sentry issues and error reporting data.',
    icon: 'AlertOctagon',
    status: 'inactive',
    version: '0.1.0',
    category: 'dev',
    downloads: 12000
  },
  {
    id: 'puppeteer',
    name: 'Puppeteer',
    packageName: '@modelcontextprotocol/server-puppeteer',
    description: 'Browser automation for scraping and testing.',
    icon: 'Globe',
    status: 'inactive',
    version: '0.3.0',
    category: 'dev',
    downloads: 18000
  },
  {
    id: 'sequential-thinking',
    name: 'Sequential Thinking',
    packageName: '@modelcontextprotocol/server-sequential-thinking',
    description: 'Tools for structured thought processes and problem solving.',
    icon: 'BrainCircuit',
    status: 'inactive',
    version: '0.1.0',
    category: 'ai',
    downloads: 5000
  }
];

const API_KEY = "91bfe169-b981-41bf-bd21-fcb5c9123070";
const BASE_URL = "https://api.smithery.ai/v1/search";

export async function fetchRegistryServers(query: string = ''): Promise<MCPServer[]> {
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': API_KEY,
      },
      body: JSON.stringify({ 
        query: query || 'mcp', 
        limit: 100 
      }),
    });

    if (!response.ok) {
      // Throwing here will trigger the catch block with the fallback data
      throw new Error(`Status: ${response.status}`);
    }

    const data = await response.json();
    const results = Array.isArray(data) ? data : (data.results || []);

    return results.map((item: any) => ({
      id: item.name || item.id, 
      name: formatName(item.name),
      packageName: item.name,
      description: item.description || 'No description available.',
      icon: determineIcon(item.name),
      status: 'inactive', 
      version: item.version || 'latest',
      category: determineCategory(item.name, item.description),
      downloads: item.downloads || 0,
    }));

  } catch (error) {
    console.warn('API fetch failed (likely CORS or Offline), using fallback registry data.', error);
    
    // Apply local filtering to fallback data so search still works
    if (!query) return FALLBACK_SERVERS;
    const lower = query.toLowerCase();
    return FALLBACK_SERVERS.filter(s => 
      s.name.toLowerCase().includes(lower) || 
      s.packageName.toLowerCase().includes(lower) || 
      s.description.toLowerCase().includes(lower)
    );
  }
}

function formatName(packageName: string): string {
  if (!packageName) return 'Unknown Server';
  const parts = packageName.split('/');
  const name = parts[parts.length - 1];
  return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function determineCategory(name: string, desc: string): any {
  const text = (name + desc).toLowerCase();
  if (text.includes('db') || text.includes('sql') || text.includes('data')) return 'data';
  if (text.includes('dev') || text.includes('git') || text.includes('code')) return 'dev';
  if (text.includes('search') || text.includes('web') || text.includes('fetch')) return 'utility';
  if (text.includes('slack') || text.includes('mail') || text.includes('chat')) return 'productivity';
  if (text.includes('ai') || text.includes('llm') || text.includes('memory') || text.includes('thinking')) return 'ai';
  return 'utility';
}

function determineIcon(name: string): string {
  const n = name.toLowerCase();
  if (n.includes('github') || n.includes('git')) return 'Github';
  if (n.includes('postgres') || n.includes('sql')) return 'Database';
  if (n.includes('filesystem') || n.includes('fs')) return 'HardDrive';
  if (n.includes('brave') || n.includes('google') || n.includes('search')) return 'Search';
  if (n.includes('slack') || n.includes('discord')) return 'MessageSquare';
  if (n.includes('memory') || n.includes('thinking')) return 'Brain';
  if (n.includes('linear')) return 'ListTodo';
  if (n.includes('sentry')) return 'AlertOctagon';
  if (n.includes('puppeteer')) return 'Globe';
  if (n.includes('fetch')) return 'DownloadCloud';
  return 'Box';
}