import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, Download, Users, Activity, Clock, TrendingUp, Utensils,
  ArrowUpRight, ArrowDownRight, Sparkles, Calendar
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend, Cell, ComposedChart
} from 'recharts';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import {
  attendanceData, crowdFlowData, volunteerEfficiencyData,
  responseTimeData, gatePerformanceData, foodSalesData
} from '../data/mockData.js';

const TABS = [
  { id: 'attendance', label: 'Attendance' },
  { id: 'crowd', label: 'Crowd Flow' },
  { id: 'volunteers', label: 'Volunteers' },
  { id: 'response', label: 'Response Time' },
  { id: 'gates', label: 'Gate Performance' },
  { id: 'food', label: 'Food Sales' },
];

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const [tab, setTab] = useState('attendance');
  const [exporting, setExporting] = useState(false);

  const exportReport = () => {
    setExporting(true);
    setTimeout(() => setExporting(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Analytics</h1>
          <p className="text-sm text-slate-500 mt-1">Comprehensive performance insights · Last 24 hours</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition">
            <Calendar size={15} /> Jul 4, 2026
          </button>
          <button
            onClick={exportReport}
            disabled={exporting}
            className="flex items-center gap-1.5 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 transition disabled:opacity-60"
          >
            {exporting ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}><Sparkles size={15} /></motion.span> : <Download size={15} />}
            {exporting ? 'Generating...' : 'Export Report'}
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Attendance" value="78,420" icon={Users} color="primary" trend="up" trendValue="+12%" subtitle="Today" />
        <KPICard title="Avg Crowd Density" value="78%" icon={Activity} color="warning" trend="up" trendValue="+4%" />
        <KPICard title="Volunteer Efficiency" value="94%" icon={TrendingUp} color="secondary" trend="up" trendValue="+2%" />
        <KPICard title="Avg Response Time" value="3.2m" icon={Clock} color="danger" trend="down" trendValue="-18%" subtitle="Faster" />
      </div>

      {/* Tab bar */}
      <div className="flex flex-wrap gap-1.5">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === t.id ? 'bg-primary-600 text-white shadow-glow' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Charts based on tab */}
      <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {tab === 'attendance' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <GlassCard className="p-5">
              <SectionTitle title="Attendance Over Time" subtitle="24-hour trend with AI prediction" />
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={attendanceData}>
                  <defs>
                    <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="pGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#94a3b8' }} interval={2} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Area type="monotone" dataKey="fans" stroke="#2563eb" strokeWidth={2.5} fill="url(#aGrad)" name="Actual" />
                  <Area type="monotone" dataKey="predicted" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" fill="url(#pGrad)" name="AI Predicted" />
                </AreaChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className="p-5">
              <SectionTitle title="Peak Attendance" subtitle="Hourly breakdown" />
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={attendanceData.slice(10, 22)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                  <Bar dataKey="fans" radius={[8, 8, 0, 0]} barSize={24}>
                    {attendanceData.slice(10, 22).map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        )}

        {tab === 'crowd' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <GlassCard className="p-5">
              <SectionTitle title="Gate Inflow vs Outflow" subtitle="Fan movement by gate" />
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={crowdFlowData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="gate" tick={{ fontSize: 10, fill: '#94a3b8' }} angle={-20} textAnchor="end" height={50} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="inflow" fill="#2563eb" radius={[6, 6, 0, 0]} name="Inflow" />
                  <Bar dataKey="outflow" fill="#10b981" radius={[6, 6, 0, 0]} name="Outflow" />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className="p-5">
              <SectionTitle title="Crowd Density Radar" subtitle="Multi-zone comparison" />
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={crowdFlowData}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="gate" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                  <PolarRadiusAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                  <Radar name="Inflow" dataKey="inflow" stroke="#2563eb" fill="#2563eb" fillOpacity={0.3} strokeWidth={2} />
                  <Radar name="Outflow" dataKey="outflow" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                </RadarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        )}

        {tab === 'volunteers' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <GlassCard className="p-5">
              <SectionTitle title="Volunteer Efficiency" subtitle="Weekly task completion" />
              <ResponsiveContainer width="100%" height={320}>
                <ComposedChart data={volunteerEfficiencyData}>
                  <defs>
                    <linearGradient id="vGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar yAxisId="left" dataKey="tasks" fill="#2563eb" radius={[6, 6, 0, 0]} name="Tasks Completed" barSize={20} />
                  <Line yAxisId="right" type="monotone" dataKey="satisfaction" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} name="Satisfaction %" />
                </ComposedChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className="p-5">
              <SectionTitle title="Performance Summary" subtitle="Key metrics" />
              <div className="space-y-4">
                {[
                  { label: 'Tasks Completed', value: 2840, max: 3000, color: 'primary' },
                  { label: 'Avg Satisfaction', value: 94, max: 100, color: 'secondary', suffix: '%' },
                  { label: 'Response Rate', value: 97, max: 100, color: 'secondary', suffix: '%' },
                  { label: 'On-Time Delivery', value: 89, max: 100, color: 'warning', suffix: '%' },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-slate-600">{m.label}</span>
                      <span className="text-sm font-bold text-slate-900">{m.value}{m.suffix || ''}</span>
                    </div>
                    <ProgressBar value={(m.value / m.max) * 100} color={m.color} />
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {tab === 'response' && (
          <GlassCard className="p-5">
            <SectionTitle title="Response Time Trends" subtitle="Medical vs Security — monthly average" />
            <ResponsiveContainer width="100%" height={360}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} unit="s" />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="medical" stroke="#ef4444" strokeWidth={3} dot={{ r: 5 }} name="Medical (sec)" />
                <Line type="monotone" dataKey="security" stroke="#2563eb" strokeWidth={3} dot={{ r: 5 }} name="Security (sec)" />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>
        )}

        {tab === 'gates' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <GlassCard className="p-5">
              <SectionTitle title="Gate Throughput" subtitle="Fans processed per gate" />
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={gatePerformanceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis dataKey="gate" type="category" tick={{ fontSize: 10, fill: '#94a3b8' }} width={60} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                  <Bar dataKey="throughput" fill="#2563eb" radius={[0, 6, 6, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className="p-5">
              <SectionTitle title="Gate Satisfaction" subtitle="Fan rating per gate" />
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={gatePerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="gate" tick={{ fontSize: 10, fill: '#94a3b8' }} angle={-20} textAnchor="end" height={50} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                  <Bar dataKey="satisfaction" radius={[6, 6, 0, 0]} barSize={20}>
                    {gatePerformanceData.map((entry, i) => (
                      <Cell key={i} fill={entry.satisfaction > 90 ? '#10b981' : entry.satisfaction > 80 ? '#f59e0b' : '#ef4444'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>
          </div>
        )}

        {tab === 'food' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <GlassCard className="p-5">
              <SectionTitle title="Food Sales by Stall" subtitle="Revenue vs target" />
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={foodSalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} angle={-20} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="sales" fill="#10b981" radius={[6, 6, 0, 0]} name="Sales" barSize={18} />
                  <Bar dataKey="target" fill="#e2e8f0" radius={[6, 6, 0, 0]} name="Target" barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </GlassCard>

            <GlassCard className="p-5">
              <SectionTitle title="Top Performing Stalls" subtitle="By revenue" />
              <div className="space-y-3">
                {[...foodSalesData].sort((a, b) => b.sales - a.sales).map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                      i === 0 ? 'bg-warning-100 text-warning-700' : 'bg-slate-100 text-slate-500'
                    }`}>{i + 1}</span>
                    <span className="flex-1 text-sm font-medium text-slate-700 truncate">{f.name}</span>
                    <span className="text-sm font-bold text-slate-900">${f.sales.toLocaleString()}</span>
                    <span className={`flex items-center text-xs ${f.sales > f.target ? 'text-secondary-600' : 'text-danger-600'}`}>
                      {f.sales > f.target ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                      {Math.round((f.sales / f.target) * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}
      </motion.div>

      {/* Export notice */}
      {exporting && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-3 text-sm text-white shadow-glass-lg z-[80]"
        >
          <span className="flex items-center gap-2"><Sparkles size={15} className="text-primary-400" /> Generating PDF report with AI insights...</span>
        </motion.div>
      )}
    </div>
  );
}
