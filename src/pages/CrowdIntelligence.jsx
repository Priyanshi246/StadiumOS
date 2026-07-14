import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity, TrendingUp, AlertTriangle, Lightbulb, Users, Clock,
  ArrowRight, Gauge, MapPin, Sparkles, Shield
} from 'lucide-react';
import {
  BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid,
  LineChart, Line, ComposedChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { useApp } from '../context/AppContext.jsx';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import StadiumMap from '../components/StadiumMap.jsx';

export default function CrowdIntelligence() {
  const { gates, mock } = useApp();
  const [selectedGate, setSelectedGate] = useState(gates[1]);

  const highRisk = gates.filter((g) => g.risk === 'high').length;
  const mediumRisk = gates.filter((g) => g.risk === 'medium').length;
  const avgDensity = Math.round(gates.reduce((a, g) => a + g.density, 0) / gates.length);
  const totalQueue = gates.reduce((a, g) => a + g.queue, 0);

  const gateChartData = gates.slice(0, 12).map((g) => ({
    name: g.name.replace('Gate ', ''),
    density: g.density,
    queue: g.queue,
    risk: g.risk,
  }));

  const predictionData = Array.from({ length: 12 }, (_, i) => ({
    time: `+${(i + 1) * 5}m`,
    predicted: Math.min(100, avgDensity + i * 2 + Math.random() * 5),
    current: avgDensity,
  }));

  const riskPie = [
    { name: 'High', value: highRisk, fill: '#ef4444' },
    { name: 'Medium', value: mediumRisk, fill: '#f59e0b' },
    { name: 'Low', value: gates.length - highRisk - mediumRisk, fill: '#10b981' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Crowd Intelligence</h1>
        <p className="text-sm text-slate-500 mt-1">Real-time density analysis across all 20 gates with AI predictions</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Avg Crowd Density" value={`${avgDensity}%`} icon={Gauge} color="warning" trend="up" trendValue="+4%" />
        <KPICard title="High-Risk Gates" value={highRisk} icon={AlertTriangle} color="danger" alert subtitle="Need attention" />
        <KPICard title="Total Queue Length" value={`${totalQueue}m`} icon={Clock} color="primary" trend="down" trendValue="-8m" />
        <KPICard title="Total Flow" value={gates.reduce((a, g) => a + g.flow, 0).toLocaleString()} icon={TrendingUp} color="secondary" subtitle="Fans/min" />
      </div>

      {/* Heatmap + gate detail */}
      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-5">
          <SectionTitle title="Live Heatmap" subtitle="Gate-level crowd density" action={<Badge color="secondary" pulse>Live</Badge>} />
          <StadiumMap onGateClick={(g) => setSelectedGate(g)} height={420} />
        </GlassCard>

        <GlassCard className="p-5">
          <SectionTitle title={selectedGate.name} subtitle="Gate details" />
          <div className="space-y-4">
            <div className="rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Risk Level</span>
                <Badge color={selectedGate.risk === 'high' ? 'danger' : selectedGate.risk === 'medium' ? 'warning' : 'secondary'} pulse={selectedGate.risk === 'high'}>
                  {selectedGate.risk.toUpperCase()}
                </Badge>
              </div>
              <div className="mt-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold">{selectedGate.density}</span>
                  <span className="text-lg text-slate-400">%</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Crowd density</p>
              </div>
              <ProgressBar value={selectedGate.density} color={selectedGate.risk === 'high' ? 'danger' : selectedGate.risk === 'medium' ? 'warning' : 'secondary'} className="mt-3" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <Clock size={16} className="text-slate-400" />
                <p className="text-xl font-bold text-slate-900 mt-1">{selectedGate.queue}m</p>
                <p className="text-xs text-slate-500">Queue time</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <Users size={16} className="text-slate-400" />
                <p className="text-xl font-bold text-slate-900 mt-1">{selectedGate.volunteers}</p>
                <p className="text-xs text-slate-500">Volunteers</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <TrendingUp size={16} className="text-slate-400" />
                <p className="text-xl font-bold text-slate-900 mt-1">{selectedGate.flow}</p>
                <p className="text-xs text-slate-500">Flow/min</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <Shield size={16} className="text-slate-400" />
                <p className="text-xl font-bold text-slate-900 mt-1 capitalize">{selectedGate.status}</p>
                <p className="text-xs text-slate-500">Status</p>
              </div>
            </div>

            <div className="rounded-xl border-2 border-dashed border-slate-200 p-3">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">AI Suggestion</p>
              <p className="text-sm text-slate-700 mt-1">
                {selectedGate.risk === 'high'
                  ? `Open adjacent gate to redistribute flow. Deploy ${Math.ceil(selectedGate.queue / 4)} additional volunteers.`
                  : selectedGate.risk === 'medium'
                  ? 'Monitor closely. Consider preemptive volunteer deployment.'
                  : 'Operating within safe parameters. No action needed.'}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-5">
          <SectionTitle title="Gate Density & Queue" subtitle="Comparison across gates" />
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={gateChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Bar yAxisId="left" dataKey="density" radius={[6, 6, 0, 0]} barSize={22}>
                {gateChartData.map((entry, i) => (
                  <Cell key={i} fill={entry.risk === 'high' ? '#ef4444' : entry.risk === 'medium' ? '#f59e0b' : '#10b981'} />
                ))}
              </Bar>
              <Line yAxisId="right" type="monotone" dataKey="queue" stroke="#2563eb" strokeWidth={2} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="p-5">
          <SectionTitle title="AI Crowd Prediction" subtitle="Next 60 minutes forecast" action={<Badge color="warning"><Sparkles size={11} /> AI</Badge>} />
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={predictionData}>
              <defs>
                <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Line type="monotone" dataKey="current" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Current" />
              <Line type="monotone" dataKey="predicted" stroke="#f59e0b" strokeWidth={3} dot={{ r: 3 }} name="Predicted" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Recommendations */}
      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-5">
          <SectionTitle title="AI Recommendations" subtitle="Actionable intelligence" />
          <div className="space-y-3">
            {mock.aiRecommendations.map((r) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 rounded-xl border border-slate-100 p-4 hover:shadow-glass transition"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  r.priority === 'high' ? 'bg-danger-100 text-danger-600' :
                  r.priority === 'medium' ? 'bg-warning-100 text-warning-600' :
                  'bg-secondary-100 text-secondary-600'
                }`}>
                  <Lightbulb size={18} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">{r.title}</p>
                    <Badge color={r.priority === 'high' ? 'danger' : r.priority === 'medium' ? 'warning' : 'secondary'}>{r.priority}</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{r.description}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="flex items-center gap-1 text-xs font-semibold text-primary-600">
                      <ArrowRight size={12} /> {r.action}
                    </span>
                    <span className="text-xs text-slate-400">{r.confidence}% confidence</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <SectionTitle title="Risk Distribution" subtitle="All gates" />
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={riskPie} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {riskPie.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {riskPie.map((r) => (
              <div key={r.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: r.fill }} />
                  <span className="text-slate-600">{r.name} risk</span>
                </span>
                <span className="text-sm font-bold text-slate-900">{r.value} gates</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
