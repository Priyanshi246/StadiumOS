import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu, Activity, Siren, Users, Utensils, Car, Sparkles, Send,
  AlertTriangle, CheckCircle2, Clock, MapPin, Zap, Radio, TrendingUp, Trash2
} from 'lucide-react';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import Timeline from '../components/Timeline.jsx';
import { useApp } from '../context/AppContext.jsx';

const COPILOT_SEED = [
  { role: 'assistant', content: 'Operations Copilot online. I\'m monitoring all systems. Current status: **2 high-priority alerts** need attention. Shall I brief you?' },
];

function copilotRespond(query) {
  const q = query.toLowerCase();
  if (q.includes('gate')) return 'Gate B is at 94% density with a 24-min queue. **Recommendation:** Open Gate D immediately and redirect 600 arrivals. This reduces Gate B queue to 8 min. Deploy 6 volunteers to Gate D for processing.';
  if (q.includes('food') || q.includes('inventory') || q.includes('stock')) return 'Food inventory check: **Burger Lab at 18%** (sellout in 22 min), Taco Cantina at 32%. All other stalls above 50%. Dispatch restock crew to Food Court North.';
  if (q.includes('volunteer') || q.includes('staff')) return 'Volunteer status: 94 available, 28 deployed, 18 on break. **South Stand needs 6 more volunteers** for the upcoming surge. I can auto-assign the nearest 6 available volunteers — shall I proceed?';
  if (q.includes('parking')) return 'Parking: **78% occupied** (11,800/15,000). Lot B nearly full at 97%. Direct new arrivals to Lot D (79% full) or Lot C (85%). Activate overflow signage on Route 3.';
  if (q.includes('clean')) return 'Cleaning status: North and West Stands in progress (14 crew total). South Stand pending — last cleaned 2h ago. **Recommend deploying 6 cleaners** to South Stand during halftime.';
  if (q.includes('incident') || q.includes('emergency')) return '7 active incidents: 2 medical, 3 security, 1 lost child, 1 crowd surge. All critical cases have assigned teams. Average response time: 3.2 min — 18% better than target.';
  return 'I\'m tracking all operations in real time. Ask me about gates, food inventory, volunteers, parking, cleaning, or active incidents. I can generate deployment plans and resource recommendations instantly.';
}

export default function OperationsCenter() {
  const { gates, incidents, volunteers, mock, kpis } = useApp();
  const [messages, setMessages] = useState(COPILOT_SEED);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const send = (text) => {
    const q = text || input;
    if (!q.trim()) return;
    setMessages((m) => [...m, { role: 'user', content: q }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { role: 'assistant', content: copilotRespond(q) }]);
    }, 800 + Math.random() * 500);
  };

  const ops = mock.operationsData;
  const activeIncidents = incidents.filter((i) => i.status === 'active').slice(0, 5);
  const availableVols = volunteers.filter((v) => v.status === 'available').length;
  const lowStockStalls = mock.foodStalls.filter((f) => f.inventory < 30);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Operations Center</h1>
          <p className="text-sm text-slate-500 mt-1">Mission control · Real-time resource allocation</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge color="danger" pulse>2 Critical</Badge>
          <Badge color="secondary" pulse>Systems Online</Badge>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Active Incidents" value={kpis.emergencyAlerts} icon={Siren} color="danger" alert />
        <KPICard title="Volunteers Deployed" value={volunteers.filter((v) => v.status === 'deployed').length} icon={Users} color="primary" subtitle={`${availableVols} available`} />
        <KPICard title="Food Stalls Open" value={mock.foodStalls.filter((f) => f.status === 'open').length} icon={Utensils} color="warning" subtitle={`${lowStockStalls.length} low stock`} />
        <KPICard title="Parking Occupied" value={`${Math.round((ops.parking.occupied / ops.parking.total) * 100)}%`} icon={Car} color="secondary" subtitle={`${ops.parking.occupied.toLocaleString()}/${ops.parking.total.toLocaleString()}`} />
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Incident feed */}
        <GlassCard className="p-5">
          <SectionTitle title="Incident Feed" subtitle="Live operations" action={<Badge color="danger" pulse>{activeIncidents.length} active</Badge>} />
          <Timeline items={activeIncidents} compact />
        </GlassCard>

        {/* AI Copilot */}
        <GlassCard className="lg:col-span-2 p-0 overflow-hidden flex flex-col" style={{ minHeight: 400 }}>
          <div className="flex items-center justify-between bg-gradient-to-r from-slate-900 to-slate-800 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600">
                <Cpu size={20} />
              </div>
              <div>
                <p className="font-bold">Operations Copilot</p>
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary-400 animate-blink" /> AI actively monitoring
                </p>
              </div>
            </div>
            <Sparkles size={20} className="text-primary-400" />
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-3" style={{ maxHeight: 280 }}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                  msg.role === 'user' ? 'bg-primary-600 text-white rounded-br-md' : 'bg-white text-slate-700 shadow-sm rounded-bl-md border border-slate-100'
                }`}>
                  <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                </div>
              </motion.div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm border border-slate-100">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span key={i} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 bg-white p-3">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {['Gate status', 'Food inventory', 'Volunteer deployment', 'Parking', 'Cleaning'].map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition">{s}</button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask the Operations Copilot..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-primary-400 focus:bg-white transition"
              />
              <button onClick={() => send()} className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition">
                <Send size={16} />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Resource allocation grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Gate status */}
        <GlassCard className="p-5">
          <SectionTitle title="Gate Status" subtitle="All 20 gates" />
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {gates.slice(0, 10).map((g) => (
              <div key={g.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                <div className={`h-2 w-2 rounded-full ${
                  g.risk === 'high' ? 'bg-danger-500' : g.risk === 'medium' ? 'bg-warning-500' : 'bg-secondary-500'
                }`} />
                <span className="text-sm font-semibold text-slate-800 w-16">{g.name}</span>
                <div className="flex-1">
                  <ProgressBar value={g.density} color={g.risk === 'high' ? 'danger' : g.risk === 'medium' ? 'warning' : 'secondary'} />
                </div>
                <span className="text-xs text-slate-500 w-10 text-right">{g.density}%</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Food inventory */}
        <GlassCard className="p-5">
          <SectionTitle title="Food Inventory" subtitle="Low stock alerts" action={<Badge color="warning">{lowStockStalls.length} low</Badge>} />
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {[...lowStockStalls, ...mock.foodStalls.filter((f) => f.inventory >= 30).slice(0, 4)].map((f) => (
              <div key={f.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                <Utensils size={15} className={f.inventory < 30 ? 'text-danger-500' : 'text-slate-400'} />
                <span className="text-sm font-medium text-slate-700 flex-1 truncate">{f.name}</span>
                <span className={`text-xs font-bold ${f.inventory < 30 ? 'text-danger-600' : 'text-slate-500'}`}>{f.inventory}%</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Parking */}
        <GlassCard className="p-5">
          <SectionTitle title="Parking" subtitle="Lot occupancy" />
          <div className="space-y-3">
            {ops.parking.lots.map((lot) => {
              const pct = Math.round((lot.occupied / lot.total) * 100);
              return (
                <div key={lot.name} className="rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-slate-800">{lot.name}</span>
                    <span className="text-xs text-slate-500">{lot.occupied}/{lot.total}</span>
                  </div>
                  <ProgressBar value={pct} color={pct > 90 ? 'danger' : pct > 75 ? 'warning' : 'secondary'} />
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span className="text-slate-400">{pct}% full</span>
                    {pct > 90 && <Badge color="danger">Nearly full</Badge>}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Cleaning & volunteer deployment */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard className="p-5">
          <SectionTitle title="Cleaning Status" subtitle="Zone-by-zone" action={<Badge color="secondary">2 in progress</Badge>} />
          <div className="grid sm:grid-cols-2 gap-3">
            {ops.cleaning.map((c) => (
              <div key={c.zone} className={`rounded-xl p-3 ${
                c.status === 'complete' ? 'bg-secondary-50 border border-secondary-100' :
                c.status === 'in-progress' ? 'bg-primary-50 border border-primary-100' :
                'bg-slate-50 border border-slate-100'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-800">{c.zone}</span>
                  {c.status === 'complete' ? <CheckCircle2 size={16} className="text-secondary-600" /> :
                   c.status === 'in-progress' ? <Clock size={16} className="text-primary-600 animate-spin" style={{ animationDuration: '3s' }} /> :
                   <AlertTriangle size={16} className="text-slate-400" />}
                </div>
                <p className="text-xs text-slate-500 mt-1 capitalize">{c.status.replace('-', ' ')}</p>
                <p className="text-xs text-slate-400 mt-0.5">{c.crew} crew · {c.lastCleaned}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <SectionTitle title="Volunteer Deployment" subtitle="Live assignments" action={<Badge color="primary">{availableVols} available</Badge>} />
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {volunteers.slice(0, 8).map((v) => (
              <div key={v.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                <img src={v.avatar} alt={v.name} className="h-8 w-8 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{v.name}</p>
                  <p className="text-xs text-slate-400">{v.gate} · {v.zone}</p>
                </div>
                <Badge color={v.status === 'available' ? 'secondary' : v.status === 'busy' || v.status === 'deployed' ? 'warning' : 'slate'}>
                  {v.status.replace('-', ' ')}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
