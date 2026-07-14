import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, Activity, Siren, Clock, Heart, Sparkles, Cloud, CloudRain,
  TrendingUp, ArrowRight, AlertTriangle, Lightbulb, Zap, MapPin
} from 'lucide-react';
import {
  AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, RadialBarChart, RadialBar
} from 'recharts';
import { useApp } from '../context/AppContext.jsx';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import StadiumMap from '../components/StadiumMap.jsx';
import Timeline from '../components/Timeline.jsx';

export default function Dashboard() {
  const { kpis, incidents, gates, mock } = useApp();
  const [selectedGate, setSelectedGate] = useState(null);

  const activeIncidents = incidents.filter((i) => i.status === 'active').slice(0, 6);
  const weather = mock.weather;
  const matches = mock.upcomingMatches;
  const recommendations = mock.aiRecommendations;

  const densityData = [
    { name: 'Low', value: gates.filter((g) => g.risk === 'low').length, fill: '#10b981' },
    { name: 'Medium', value: gates.filter((g) => g.risk === 'medium').length, fill: '#f59e0b' },
    { name: 'High', value: gates.filter((g) => g.risk === 'high').length, fill: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Operations Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">MetLife Stadium · USA vs Mexico · Live monitoring</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge color="secondary" pulse>Live Data</Badge>
          <span className="text-sm text-slate-400">Updated {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KPICard title="Total Fans" value={kpis.totalFans.toLocaleString()} icon={Users} color="primary" trend="up" trendValue="+1.2k" subtitle="Registered" />
        <KPICard title="Current Attendance" value={kpis.currentAttendance.toLocaleString()} icon={Activity} color="secondary" trend="up" trendValue="+340" subtitle="In stadium" />
        <KPICard title="Crowd Density" value={`${kpis.crowdDensity}%`} icon={TrendingUp} color="warning" trend="up" trendValue="+3%" subtitle="Overall" />
        <KPICard title="Emergency Alerts" value={kpis.emergencyAlerts} icon={Siren} color="danger" alert subtitle="Active" />
        <KPICard title="Avg Queue Time" value={`${kpis.avgQueueTime}m`} icon={Clock} color="warning" trend="down" trendValue="-2m" subtitle="Across gates" />
        <KPICard title="Volunteer Avail." value={`${kpis.volunteerAvailability}%`} icon={Heart} color="secondary" subtitle="94 of 150" />
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Stadium map */}
        <GlassCard className="lg:col-span-2 p-5">
          <SectionTitle
            title="Interactive Stadium Map"
            subtitle="Real-time crowd density with heatmap overlay"
            action={<Link to="/crowd" className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1">View detail <ArrowRight size={14} /></Link>}
          />
          <StadiumMap onGateClick={setSelectedGate} height={400} />
          {selectedGate && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex items-center gap-4 rounded-xl bg-slate-50 p-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                selectedGate.risk === 'high' ? 'bg-danger-100 text-danger-600' :
                selectedGate.risk === 'medium' ? 'bg-warning-100 text-warning-600' :
                'bg-secondary-100 text-secondary-600'
              }`}>
                <MapPin size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900">{selectedGate.name}</p>
                <p className="text-xs text-slate-500">Density {selectedGate.density}% · Queue {selectedGate.queue}m · {selectedGate.volunteers} volunteers</p>
              </div>
              <Badge color={selectedGate.risk === 'high' ? 'danger' : selectedGate.risk === 'medium' ? 'warning' : 'secondary'} pulse={selectedGate.risk === 'high'}>
                {selectedGate.risk} risk
              </Badge>
            </motion.div>
          )}
        </GlassCard>

        {/* Right column: density + weather */}
        <div className="space-y-6">
          <GlassCard className="p-5">
            <SectionTitle title="Crowd Risk Distribution" subtitle="Across 20 gates" />
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="50%" height={140}>
                <RadialBarChart innerRadius="40%" outerRadius="100%" data={densityData} startAngle={90} endAngle={-270}>
                  <RadialBar background dataKey="value" cornerRadius={8} />
                  <Tooltip />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {densityData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.fill }} />
                      <span className="text-slate-600">{d.name}</span>
                    </span>
                    <span className="text-sm font-bold text-slate-900">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Weather widget */}
          <GlassCard className="p-5">
            <SectionTitle title="Weather" subtitle="Live conditions" />
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-white">
                <CloudRain size={32} />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900">{weather.temp}°C</p>
                <p className="text-sm text-slate-500">{weather.condition}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-xs text-slate-400">Humidity</p>
                <p className="text-sm font-bold text-slate-900">{weather.humidity}%</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-xs text-slate-400">Wind</p>
                <p className="text-sm font-bold text-slate-900">{weather.wind} km/h</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-xs text-slate-400">UV</p>
                <p className="text-sm font-bold text-slate-900">{weather.uvIndex}</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Bottom grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Live alerts */}
        <GlassCard className="p-5">
          <SectionTitle
            title="Live Alerts"
            subtitle="Recent incidents"
            action={<Link to="/emergency" className="text-sm font-semibold text-primary-600 hover:text-primary-700">View all</Link>}
          />
          <Timeline items={activeIncidents} compact />
        </GlassCard>

        {/* AI recommendations */}
        <GlassCard className="p-5">
          <SectionTitle
            title="AI Recommendations"
            subtitle="Generated by StadiumGPT"
            action={<Badge color="warning"><Sparkles size={11} /> AI</Badge>}
          />
          <div className="space-y-3">
            {recommendations.slice(0, 4).map((r) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-xl border border-slate-100 p-3 hover:shadow-glass transition"
              >
                <div className="flex items-start gap-2.5">
                  <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    r.priority === 'high' ? 'bg-danger-100 text-danger-600' :
                    r.priority === 'medium' ? 'bg-warning-100 text-warning-600' :
                    'bg-secondary-100 text-secondary-600'
                  }`}>
                    <Lightbulb size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900">{r.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{r.description}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge color={r.priority === 'high' ? 'danger' : r.priority === 'medium' ? 'warning' : 'secondary'}>{r.priority}</Badge>
                      <span className="text-xs text-slate-400">{r.confidence}% confidence</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Upcoming matches + attendance trend */}
        <div className="space-y-6">
          <GlassCard className="p-5">
            <SectionTitle title="Upcoming Matches" subtitle="Schedule" />
            <div className="space-y-2.5">
              {matches.map((m) => (
                <div key={m.id} className={`rounded-xl p-3 ${m.status === 'live' ? 'bg-danger-50 border border-danger-100' : 'bg-slate-50'}`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900">{m.home} vs {m.away}</p>
                    {m.status === 'live' && <Badge color="danger" pulse>LIVE</Badge>}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                    <span>{m.stage}</span>
                    <span>{m.date} · {m.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <SectionTitle title="Attendance Trend" subtitle="24-hour forecast" />
            <ResponsiveContainer width="100%" height={120}>
              <AreaChart data={mock.attendanceData.slice(8, 24)}>
                <defs>
                  <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#94a3b8' }} interval={3} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Area type="monotone" dataKey="fans" stroke="#2563eb" strokeWidth={2} fill="url(#attGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
