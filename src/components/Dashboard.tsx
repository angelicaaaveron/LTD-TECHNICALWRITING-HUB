import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { Clock, CheckCircle2, AlertCircle, FileText, TrendingUp, ArrowUpRight, ArrowDownRight, Activity, PieChart as PieChartIcon } from 'lucide-react';
import { ANALYTICS_DATA, MOCK_DOCUMENTS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const STATS = [
  { label: 'Pending', value: 12, icon: AlertCircle, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { label: 'In Progress', value: 8, icon: Clock, color: 'text-ltd-red', bg: 'bg-ltd-red/10' },
  { label: 'For Approval', value: 5, icon: FileText, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { label: 'Completed', value: 45, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
];

const DISTRIBUTION_DATA = [
  { name: 'Technical', value: 40, color: '#6B0D16' },
  { name: 'Memos', value: 30, color: '#C5A059' },
  { name: 'Proposals', value: 20, color: '#1E293B' },
  { name: 'Others', value: 10, color: '#94A3B8' },
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-8 overflow-y-auto h-full bg-slate-50/50">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Overall Analytics</h2>
          <p className="text-slate-500 mt-1">Real-time tracking and performance metrics for LTD Technical Writing.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200 flex items-center gap-3 px-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-medium text-slate-600">Analytics Live</span>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 group hover:border-ltd-gold/50 transition-all hover:shadow-xl hover:shadow-ltd-red/5"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-2xl", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-3 h-3" />
                12%
              </div>
            </div>
            <h3 className="text-4xl font-bold text-slate-900 mb-1">{stat.value}</h3>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-ltd-red" />
                Writing Velocity
              </h3>
              <p className="text-sm text-slate-500">Document completion rate over the last 5 days</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-ltd-red" />
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200" />
                <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">In Progress</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA}>
                <defs>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6B0D16" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6B0D16" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="completed" stroke="#6B0D16" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
                <Area type="monotone" dataKey="inProgress" stroke="#e2e8f0" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution Chart */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-ltd-gold" />
              Distribution
            </h3>
          </div>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DISTRIBUTION_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {DISTRIBUTION_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-slate-900">70</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</span>
            </div>
          </div>
          <div className="mt-8 space-y-3">
            {DISTRIBUTION_DATA.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200 lg:col-span-3">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Key Performance Indicators</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Avg. Completion Time</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">2.4 Days</span>
                <span className="text-xs font-bold text-emerald-500">-15% from last month</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[75%] h-full bg-ltd-red" />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Review Accuracy</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">98.2%</span>
                <span className="text-xs font-bold text-emerald-500">+2.1% from last month</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[98%] h-full bg-ltd-gold" />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">AI Verification Rate</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">100%</span>
                <span className="text-xs font-bold text-emerald-500">Target Reached</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-full h-full bg-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
