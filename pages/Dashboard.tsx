import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { Activity, Server, Zap, AlertTriangle, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const data = [
  { time: '10:00', reqs: 400, errors: 2 },
  { time: '10:05', reqs: 300, errors: 5 },
  { time: '10:10', reqs: 550, errors: 1 },
  { time: '10:15', reqs: 450, errors: 3 },
  { time: '10:20', reqs: 700, errors: 0 },
  { time: '10:25', reqs: 600, errors: 2 },
  { time: '10:30', reqs: 800, errors: 4 },
];

const StatCard: React.FC<{ title: string; value: string; sub: string; icon: any; color: string }> = ({ title, value, sub, icon: Icon, color }) => (
  <div className="bg-zinc-900/50 backdrop-blur border border-white/5 p-5 rounded-xl flex flex-col relative overflow-hidden group">
    <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
      <Icon className="w-16 h-16" />
    </div>
    <div className="flex items-center space-x-3 mb-3">
      <div className={`p-2 rounded-lg bg-zinc-950 border border-white/10 ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-zinc-400 text-sm font-medium">{title}</h3>
    </div>
    <div className="text-2xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-zinc-500">{sub}</div>
  </div>
);

const Dashboard: React.FC = () => {
  const { installedServerIds } = useStore();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white tracking-tight">System Dashboard</h1>
        <div className="flex items-center space-x-2 text-sm text-zinc-400">
          <Clock className="w-4 h-4" />
          <span>Last updated: just now</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Requests" 
          value="24.5k" 
          sub="+12% from last hour" 
          icon={Activity} 
          color="text-purple-400" 
        />
        <StatCard 
          title="Active Servers" 
          value={`${installedServerIds.length}`}
          sub="All Systems Operational" 
          icon={Server} 
          color="text-emerald-400" 
        />
        <StatCard 
          title="Avg Latency" 
          value="42ms" 
          sub="Optimal Performance" 
          icon={Zap} 
          color="text-blue-400" 
        />
        <StatCard 
          title="Error Rate" 
          value="0.1%" 
          sub="Within tolerance" 
          icon={AlertTriangle} 
          color="text-emerald-400" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Request Volume</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorReqs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c084fc" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="time" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#c084fc' }}
                />
                <Area type="monotone" dataKey="reqs" stroke="#c084fc" strokeWidth={2} fillOpacity={1} fill="url(#colorReqs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Server Status */}
        <div className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Server Latency</h2>
          <div className="space-y-4">
            {installedServerIds.length === 0 && (
              <div className="text-zinc-500 text-sm">No servers installed. Visit Marketplace.</div>
            )}
            {installedServerIds.slice(0, 5).map((serverId, idx) => (
              <div key={serverId} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-sm text-zinc-300 capitalize">{serverId.replace('mcp-', '')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-zinc-500 font-mono">
                    {Math.floor(Math.random() * 40 + 10)}ms
                  </span>
                  <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${Math.floor(Math.random() * 60 + 20)}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
            {installedServerIds.length > 5 && (
              <div className="text-xs text-zinc-500 text-center pt-2">
                +{installedServerIds.length - 5} more active
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-white/5">
             <h3 className="text-sm font-medium text-zinc-400 mb-3">Recent System Events</h3>
             <div className="space-y-3">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="flex text-xs">
                   <span className="text-zinc-600 font-mono mr-2">10:42:{10 + i}</span>
                   <span className="text-zinc-400">Worker process started</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;