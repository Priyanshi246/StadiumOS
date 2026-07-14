import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, ShieldCheck, AlertTriangle, Activity, Users, Eye,
  Radio, MapPin, Clock, Siren, Camera, ScanLine, Zap
} from 'lucide-react';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import SmartTable from '../components/SmartTable.jsx';
import Timeline from '../components/Timeline.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function SecurityPortal() {
  const { mock, incidents } = useApp();
  const [threatLevel, setThreatLevel] = useState('elevated');

  const securityStaff = mock.securityStaff;
  const secIncidents = incidents.filter((i) =>
    i.type === 'security' || i.type === 'theft' || i.type === 'fight' || i.type === 'crowd-surge'
  );

  const threatLevels = [
    { id: 'low', label: 'Low', color: 'secondary', desc: 'Normal operations' },
    { id: 'guarded', label: 'Guarded', color: 'primary', desc: 'Heightened awareness' },
    { id: 'elevated', label: 'Elevated', color: 'warning', desc: 'Significant risk' },
    { id: 'high', label: 'High', color: 'danger', desc: 'Critical threat' },
  ];

  const cameras = Array.from({ length: 8 }, (_, i) => ({
    id: `cam-${i + 1}`,
    zone: mock.STADIUM_SECTIONS[i % mock.STADIUM_SECTIONS.length],
    status: ['active', 'active', 'active', 'recording', 'active', 'maintenance', 'active', 'active'][i],
    detections: Math.floor(Math.random() * 12),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Security Portal</h1>
          <p className="text-sm text-slate-500 mt-1">Threat monitoring · 25 security staff · 8 camera zones</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-xl bg-danger-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-danger-700 transition">
            <Siren size={16} /> Security Alert
          </button>
        </div>
      </div>

      {/* Threat level banner */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-warning-500 to-warning-600 p-5 text-white">
          <div className="flex items-center gap-3">
            <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
              <Shield size={26} />
            </motion.div>
            <div>
              <p className="text-xs uppercase tracking-wide text-warning-100">Current Threat Level</p>
              <p className="text-2xl font-extrabold">ELEVATED</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {threatLevels.map((t) => (
              <button
                key={t.id}
                onClick={() => setThreatLevel(t.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  threatLevel === t.id ? 'bg-white text-warning-700' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Security Staff" value={securityStaff.length} icon={Shield} color="primary" subtitle="On duty" />
        <KPICard title="Active Incidents" value={secIncidents.filter((i) => i.status === 'active').length} icon={AlertTriangle} color="danger" alert />
        <KPICard title="Cameras Online" value={cameras.filter((c) => c.status !== 'maintenance').length} icon={Camera} color="secondary" subtitle={`of ${cameras.length}`} />
        <KPICard title="Threats Detected" value={14} icon={Eye} color="warning" trend="down" trendValue="-3" subtitle="Today" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Incident timeline */}
        <GlassCard className="lg:col-span-2 p-5">
          <SectionTitle title="Security Incident Feed" subtitle="Real-time monitoring" action={<Badge color="danger" pulse>{secIncidents.filter((i) => i.status === 'active').length} active</Badge>} />
          <Timeline items={secIncidents.slice(0, 8)} />
        </GlassCard>

        {/* Staff deployment */}
        <GlassCard className="p-5">
          <SectionTitle title="Staff Deployment" subtitle="Live positions" />
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {securityStaff.slice(0, 12).map((s) => (
              <div key={s.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                <img src={s.avatar} alt={s.name} className="h-8 w-8 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{s.name}</p>
                  <p className="text-xs text-slate-400">{s.rank} · {s.zone}</p>
                </div>
                <Badge color={s.status === 'patrolling' ? 'secondary' : s.status === 'responding' ? 'danger' : 'slate'} pulse={s.status === 'responding'}>
                  {s.status}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Camera grid + threat map */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-5">
          <SectionTitle title="Camera Surveillance" subtitle="8 zone feeds" action={<Badge color="secondary" pulse>Recording</Badge>} />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {cameras.map((c) => (
              <div key={c.id} className={`relative aspect-video rounded-xl overflow-hidden border ${
                c.status === 'maintenance' ? 'border-slate-200 bg-slate-100' : 'border-slate-700 bg-slate-900'
              }`}>
                {c.status !== 'maintenance' ? (
                  <>
                    <div className="absolute inset-0 grid-pattern opacity-20" />
                    <div className="absolute top-1.5 left-1.5 flex items-center gap-1 rounded bg-danger-600 px-1.5 py-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-blink" />
                      <span className="text-[9px] font-bold text-white">LIVE</span>
                    </div>
                    <div className="absolute bottom-1.5 left-1.5 text-[9px] text-white/70">{c.zone}</div>
                    <div className="absolute bottom-1.5 right-1.5 text-[9px] text-white/70">{c.detections} det</div>
                    <ScanLine size={14} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/30" />
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-slate-400">
                    <Camera size={20} className="opacity-30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <SectionTitle title="Threat Assessment" subtitle="AI-powered risk analysis" action={<Badge color="warning"><Zap size={11} /> AI</Badge>} />
          <div className="space-y-3">
            {[
              { zone: 'Gate B', threat: 'Crowd Surge', level: 82, color: 'danger' },
              { zone: 'Food Court North', threat: 'Pickpocketing', level: 45, color: 'warning' },
              { zone: 'VIP Lounge', threat: 'Unauthorized Access', level: 28, color: 'warning' },
              { zone: 'Parking Lot A', threat: 'Vehicle Loitering', level: 15, color: 'secondary' },
              { zone: 'Section 214', threat: 'Altercation Risk', level: 67, color: 'danger' },
            ].map((t) => (
              <div key={t.zone} className="rounded-xl border border-slate-100 p-3">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.zone}</p>
                    <p className="text-xs text-slate-500">{t.threat}</p>
                  </div>
                  <Badge color={t.color} pulse={t.level > 60}>{t.level}%</Badge>
                </div>
                <ProgressBar value={t.level} color={t.color} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
