import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, MapPin, Clock, CheckCircle2, AlertCircle, Siren, Sparkles,
  Send, Mic, Volume2, Backpack, Search, Star, MessageSquare, Zap, Phone
} from 'lucide-react';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import SmartTable from '../components/SmartTable.jsx';
import { useApp } from '../context/AppContext.jsx';

const AI_SEED = [
  { role: 'assistant', content: 'Hi! I\'m your volunteer AI assistant. I can help you find tasks, navigate the stadium, translate conversations, or handle emergency requests. How can I help?' },
];

function aiRespond(q) {
  const s = q.toLowerCase();
  if (s.includes('task')) return 'Your current tasks: **2 in progress** (guide lost child, translate for fan) and **3 pending**. The highest priority is guiding the lost child at Section 112 — deadline in 5 min.';
  if (s.includes('emergency') || s.includes('help')) return 'If this is a real emergency, tap the **SOS button** immediately. For non-urgent help, I can connect you to your supervisor or the nearest medical team (Medical Team 2, 90s ETA).';
  if (s.includes('translate')) return 'I can translate in real time! Open the **Translation page** for voice/camera translation in 12 languages. The fan at Gate A needs Spanish translation — want me to guide you there?';
  if (s.includes('where') || s.includes('location')) return 'You\'re currently assigned to **Gate B, North Stand**. The lost child is at Section 112 — that\'s a 3-minute walk west through the main concourse.';
  return 'I\'m here to help with tasks, navigation, translation, and emergencies. You have 5 assigned tasks and 2 active emergency requests. Ask me anything!';
}

export default function VolunteerPortal() {
  const { volunteers, mock } = useApp();
  const [messages, setMessages] = useState(AI_SEED);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [tab, setTab] = useState('tasks');

  const tasks = mock.volunteerTasks;
  const lostFound = mock.lostAndFound;
  const currentVolunteer = volunteers[0];

  const send = (text) => {
    const q = text || input;
    if (!q.trim()) return;
    setMessages((m) => [...m, { role: 'user', content: q }]);
    setInput('');
    setTimeout(() => setMessages((m) => [...m, { role: 'assistant', content: aiRespond(q) }]), 700);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Volunteer Portal</h1>
          <p className="text-sm text-slate-500 mt-1">Task management · AI assistant · Lost & Found</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl bg-danger-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-danger-700 transition">
          <Siren size={16} /> Emergency Request
        </button>
      </div>

      {/* Volunteer card */}
      <GlassCard className="p-5">
        <div className="flex flex-wrap items-center gap-4">
          <img src={currentVolunteer.avatar} alt={currentVolunteer.name} className="h-16 w-16 rounded-2xl object-cover" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-900">{currentVolunteer.name}</h2>
              <Badge color="secondary" pulse>On Duty</Badge>
            </div>
            <p className="text-sm text-slate-500">{currentVolunteer.zone} · {currentVolunteer.gate} · {currentVolunteer.shift} shift</p>
            <div className="mt-2 flex items-center gap-4">
              <span className="flex items-center gap-1 text-sm text-slate-600"><Star size={14} className="text-warning-500 fill-warning-500" /> {currentVolunteer.rating}</span>
              <span className="flex items-center gap-1 text-sm text-slate-600"><CheckCircle2 size={14} className="text-secondary-600" /> {currentVolunteer.tasksCompleted} tasks</span>
              <span className="flex items-center gap-1 text-sm text-slate-600"><MapPin size={14} className="text-primary-600" /> {currentVolunteer.language}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition">
              <Phone size={15} /> Call Supervisor
            </button>
            <button className="flex items-center gap-1.5 rounded-xl bg-primary-600 px-3 py-2 text-sm font-semibold text-white hover:bg-primary-700 transition">
              <MapPin size={15} /> My Location
            </button>
          </div>
        </div>
      </GlassCard>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Assigned Tasks" value={tasks.length} icon={CheckCircle2} color="primary" />
        <KPICard title="In Progress" value={tasks.filter((t) => t.status === 'in-progress').length} icon={Clock} color="warning" />
        <KPICard title="Completed" value={tasks.filter((t) => t.status === 'completed').length} icon={CheckCircle2} color="secondary" />
        <KPICard title="Emergency Reqs" value={2} icon={AlertCircle} color="danger" alert />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Tasks + Lost & Found */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-5">
            <div className="flex items-center gap-1 mb-4">
              <button onClick={() => setTab('tasks')} className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${tab === 'tasks' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Tasks</button>
              <button onClick={() => setTab('lost')} className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${tab === 'lost' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>Lost & Found</button>
            </div>

            {tab === 'tasks' && (
              <div className="space-y-3">
                {tasks.map((t) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex items-start gap-3 rounded-xl p-4 border ${
                      t.status === 'completed' ? 'bg-slate-50 border-slate-100' :
                      t.priority === 'high' ? 'bg-danger-50 border-danger-100' :
                      'bg-white border-slate-100'
                    }`}
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      t.status === 'completed' ? 'bg-secondary-100 text-secondary-600' :
                      t.priority === 'high' ? 'bg-danger-100 text-danger-600' :
                      t.priority === 'medium' ? 'bg-warning-100 text-warning-600' :
                      'bg-primary-100 text-primary-600'
                    }`}>
                      {t.status === 'completed' ? <CheckCircle2 size={17} /> : <Zap size={17} />}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${t.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{t.title}</p>
                      <div className="mt-1 flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1"><MapPin size={11} />{t.location}</span>
                        <span className="flex items-center gap-1"><Clock size={11} />{t.deadline}</span>
                      </div>
                    </div>
                    {t.status !== 'completed' && (
                      <Badge color={t.priority === 'high' ? 'danger' : t.priority === 'medium' ? 'warning' : 'slate'} pulse={t.priority === 'high' && t.status === 'pending'}>
                        {t.status.replace('-', ' ')}
                      </Badge>
                    )}
                  </motion.div>
                ))}
              </div>
            )}

            {tab === 'lost' && (
              <SmartTable
                columns={[
                  { key: 'item', label: 'Item' },
                  { key: 'location', label: 'Location' },
                  { key: 'time', label: 'Found' },
                  { key: 'status', label: 'Status', render: (r) => (
                    <Badge color={r.status === 'claimed' ? 'secondary' : 'warning'}>{r.status}</Badge>
                  ) },
                ]}
                data={lostFound}
                pageSize={5}
              />
            )}
          </GlassCard>

          {/* Other volunteers nearby */}
          <GlassCard className="p-5">
            <SectionTitle title="Nearby Volunteers" subtitle="Available for backup" />
            <div className="grid sm:grid-cols-2 gap-3">
              {volunteers.slice(1, 7).map((v) => (
                <div key={v.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <img src={v.avatar} alt={v.name} className="h-9 w-9 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{v.name}</p>
                    <p className="text-xs text-slate-400">{v.gate} · {v.language}</p>
                  </div>
                  <Badge color={v.status === 'available' ? 'secondary' : v.status === 'busy' ? 'warning' : 'slate'}>
                    {v.status.replace('-', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* AI Chat assistant */}
        <GlassCard className="p-0 overflow-hidden flex flex-col" style={{ minHeight: 520 }}>
          <div className="flex items-center justify-between bg-gradient-to-r from-primary-600 to-primary-700 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="font-bold">AI Assistant</p>
                <p className="text-xs text-primary-100">Volunteer copilot</p>
              </div>
            </div>
            <Badge color="secondary" pulse>Online</Badge>
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-3" style={{ maxHeight: 360 }}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                  msg.role === 'user' ? 'bg-primary-600 text-white' : 'bg-white text-slate-700 shadow-sm border border-slate-100'
                }`}>
                  <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-slate-100 bg-white p-3">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {['My tasks', 'Where am I?', 'Translate', 'Emergency'].map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition">{s}</button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setListening((l) => !l)}
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${listening ? 'bg-danger-100 text-danger-600 animate-pulse' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
              >
                <Mic size={17} />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder={listening ? 'Listening...' : 'Ask AI...'}
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-primary-400 focus:bg-white transition"
              />
              <button onClick={() => send()} className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition">
                <Send size={16} />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
