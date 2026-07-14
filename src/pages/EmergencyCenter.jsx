import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Siren, Heart, Shield, Flame, Baby, AlertTriangle, Activity,
  Phone, MapPin, Clock, Navigation, Megaphone, Route, Zap, X, Plus
} from 'lucide-react';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import Timeline, { timeAgo } from '../components/Timeline.jsx';
import { useApp } from '../context/AppContext.jsx';

const INCIDENT_ICONS = {
  medical: Heart,
  security: Shield,
  fire: Flame,
  'lost-child': Baby,
  'crowd-surge': AlertTriangle,
  faint: Activity,
  theft: Shield,
  fight: Shield,
};

export default function EmergencyCenter() {
  const { incidents, mock, kpis } = useApp();
  const [filter, setFilter] = useState('all');
  const [sosModal, setSosModal] = useState(false);
  const [sosActive, setSosActive] = useState(false);

  const medicalTeams = mock.medicalTeams;
  const routes = mock.evacuationRoutes;
  const announcements = mock.emergencyAnnouncements;

  const filtered = filter === 'all'
    ? incidents
    : incidents.filter((i) => i.type === filter);

  const counts = {
    medical: incidents.filter((i) => i.type === 'medical' || i.type === 'faint').length,
    security: incidents.filter((i) => i.type === 'security' || i.type === 'theft' || i.type === 'fight').length,
    fire: incidents.filter((i) => i.type === 'fire').length,
    'lost-child': incidents.filter((i) => i.type === 'lost-child').length,
  };

  const filters = [
    { id: 'all', label: 'All Incidents', count: incidents.length },
    { id: 'medical', label: 'Medical', count: counts.medical },
    { id: 'security', label: 'Security', count: counts.security },
    { id: 'fire', label: 'Fire', count: counts.fire },
    { id: 'lost-child', label: 'Lost Child', count: counts['lost-child'] },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Emergency Center</h1>
          <p className="text-sm text-slate-500 mt-1">SOS dashboard · Incident management · Evacuation coordination</p>
        </div>
        <button
          onClick={() => setSosModal(true)}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-br from-danger-600 to-danger-700 px-5 py-3 text-sm font-bold text-white shadow-glow-red hover:shadow-lg transition"
        >
          <Siren size={18} /> Trigger SOS
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Active Emergencies" value={kpis.emergencyAlerts} icon={Siren} color="danger" alert />
        <KPICard title="Medical Incidents" value={counts.medical} icon={Heart} color="danger" />
        <KPICard title="Security Incidents" value={counts.security} icon={Shield} color="warning" />
        <KPICard title="Avg Response Time" value="3.2m" icon={Clock} color="secondary" trend="down" trendValue="-0.4m" />
      </div>

      {/* SOS banner */}
      <AnimatePresence>
        {sosActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-2xl bg-danger-600 p-5 text-white"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1, repeat: Infinity }} className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  <Siren size={26} />
                </motion.div>
                <div>
                  <p className="text-lg font-extrabold">SOS ACTIVATED</p>
                  <p className="text-sm text-danger-100">All medical teams notified · Security dispatched · Nearest exit: Route Alpha (3 min)</p>
                </div>
              </div>
              <button onClick={() => setSosActive(false)} className="rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/30 transition">
                Cancel SOS
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Incident timeline */}
        <GlassCard className="lg:col-span-2 p-5">
          <SectionTitle title="Incident Timeline" subtitle="All reported events" />
          <div className="flex flex-wrap gap-2 mb-4">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  filter === f.id ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label}
                <span className={`rounded-full px-1.5 ${filter === f.id ? 'bg-white/20' : 'bg-slate-200'}`}>{f.count}</span>
              </button>
            ))}
          </div>
          <Timeline items={filtered.slice(0, 12)} />
        </GlassCard>

        {/* Nearest medical teams */}
        <div className="space-y-6">
          <GlassCard className="p-5">
            <SectionTitle title="Medical Teams" subtitle="Nearest available" action={<Badge color="secondary" pulse>5 teams</Badge>} />
            <div className="space-y-2">
              {medicalTeams.map((t) => (
                <div key={t.id} className={`rounded-xl p-3 border ${
                  t.status === 'available' ? 'bg-secondary-50 border-secondary-100' :
                  t.status === 'responding' ? 'bg-warning-50 border-warning-100' :
                  'bg-danger-50 border-danger-100'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        t.status === 'available' ? 'bg-secondary-100 text-secondary-600' :
                        t.status === 'responding' ? 'bg-warning-100 text-warning-600' :
                        'bg-danger-100 text-danger-600'
                      }`}>
                        <Heart size={15} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{t.name}</p>
                        <p className="text-xs text-slate-500">{t.lead}</p>
                      </div>
                    </div>
                    <Badge color={t.status === 'available' ? 'secondary' : t.status === 'responding' ? 'warning' : 'danger'} pulse={t.status !== 'available'}>
                      {t.status}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><MapPin size={11} />{t.location}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{t.responseTime}s ETA</span>
                    <span>{t.crew} crew</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Evacuation routes + announcements */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-5">
          <SectionTitle title="Evacuation Routes" subtitle="AI-optimized exit paths" />
          <div className="space-y-3">
            {routes.map((r) => (
              <div key={r.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 hover:shadow-glass transition">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  r.crowd === 'low' ? 'bg-secondary-100 text-secondary-600' :
                  r.crowd === 'medium' ? 'bg-warning-100 text-warning-600' :
                  'bg-danger-100 text-danger-600'
                }`}>
                  <Route size={18} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900">{r.name}</p>
                    <span className="text-xs text-slate-400">via {r.gate}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Navigation size={11} />{r.distance}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{r.time}</span>
                    <Badge color={r.crowd === 'low' ? 'secondary' : r.crowd === 'medium' ? 'warning' : 'danger'}>{r.crowd}</Badge>
                    {r.accessible && <Badge color="primary">Accessible</Badge>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <SectionTitle title="Emergency Announcements" subtitle="Active broadcasts" action={<button className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"><Plus size={14} /> New</button>} />
          <div className="space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className={`rounded-xl p-3 border ${
                a.active ? 'bg-warning-50 border-warning-100' : 'bg-slate-50 border-slate-100'
              }`}>
                <div className="flex items-start gap-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    a.type === 'drill' ? 'bg-slate-200 text-slate-600' :
                    a.type === 'weather' ? 'bg-primary-100 text-primary-600' :
                    'bg-warning-100 text-warning-600'
                  }`}>
                    <Megaphone size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-slate-700">{a.text}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className="text-xs text-slate-400">{a.time}</span>
                      {a.active && <Badge color="warning" pulse>Active</Badge>}
                      <Badge color="slate" >{a.type}</Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* SOS modal */}
      <AnimatePresence>
        {sosModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setSosModal(false)} />
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-glass-lg"
            >
              <div className="text-center">
                <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-danger-100 text-danger-600">
                  <Siren size={32} />
                </motion.div>
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">Trigger Emergency SOS</h3>
                <p className="mt-2 text-sm text-slate-500">This will immediately alert all medical teams, security staff, and the operations center.</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {[
                  { type: 'medical', icon: Heart, label: 'Medical' },
                  { type: 'security', icon: Shield, label: 'Security' },
                  { type: 'fire', icon: Flame, label: 'Fire' },
                  { type: 'lost-child', icon: Baby, label: 'Lost Child' },
                ].map((t) => (
                  <button key={t.type} className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-200 p-3 hover:border-danger-300 hover:bg-danger-50 transition">
                    <t.icon size={20} className="text-danger-600" />
                    <span className="text-xs font-semibold text-slate-700">{t.label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <button onClick={() => setSosModal(false)} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">Cancel</button>
                <button
                  onClick={() => { setSosModal(false); setSosActive(true); }}
                  className="flex-1 rounded-xl bg-danger-600 py-2.5 text-sm font-bold text-white hover:bg-danger-700 transition"
                >
                  Confirm SOS
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
