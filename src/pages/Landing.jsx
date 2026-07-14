import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, ArrowRight, Activity, Navigation, Siren, Users, Languages,
  Cpu, BarChart3, Shield, Zap, Globe, MapPin, ChevronRight, Star, CheckCircle2, Menu, X
} from 'lucide-react';
import { useState } from 'react';

const FEATURES = [
  { icon: Activity, title: 'AI Crowd Intelligence', desc: 'Real-time heatmap analysis of 82,500 fans across 20 gates with predictive density modeling and surge detection.', color: 'from-blue-500 to-blue-600' },
  { icon: Navigation, title: 'Indoor Navigation', desc: 'AR-powered wayfinding to seats, food courts, medical rooms, and exits with wheelchair-accessible routing.', color: 'from-emerald-500 to-emerald-600' },
  { icon: Siren, title: 'Emergency AI', desc: 'Instant SOS dispatch, nearest medical team routing, and AI-generated evacuation plans in under 60 seconds.', color: 'from-red-500 to-red-600' },
  { icon: Users, title: 'Volunteer Assistant', desc: '150 volunteers managed with live task assignment, AI chat support, and voice-command interface.', color: 'from-amber-500 to-amber-600' },
  { icon: Languages, title: 'Translation AI', desc: '12-language real-time voice and camera translation for the most international sporting event in history.', color: 'from-teal-500 to-teal-600' },
  { icon: Cpu, title: 'Operations Copilot', desc: 'Mission-control center with AI-generated recommendations for gate management, staffing, and resource allocation.', color: 'from-indigo-500 to-indigo-600' },
  { icon: BarChart3, title: 'Analytics', desc: 'Comprehensive dashboards for attendance, crowd flow, response times, gate performance, and food sales.', color: 'from-cyan-500 to-cyan-600' },
  { icon: Shield, title: 'Security Portal', desc: '25 security staff coordinated with real-time incident tracking, threat assessment, and response logging.', color: 'from-slate-600 to-slate-700' },
];

const ARCHITECTURE = [
  { layer: 'Presentation', tech: 'React · Vite · Tailwind · Framer Motion', icon: Sparkles },
  { layer: 'AI Layer', tech: 'Crowd Prediction · NLP · Computer Vision · Voice', icon: Cpu },
  { layer: 'Data Layer', tech: 'Real-time Streams · 50K Fan Profiles · Sensor Mesh', icon: Activity },
  { layer: 'Integration', tech: 'Maps · Translation API · Weather · Notifications', icon: Globe },
];

const TESTIMONIALS = [
  { name: 'Sarah Chen', role: 'Tournament Director, FIFA', avatar: 'https://i.pravatar.cc/80?img=5', quote: 'StadiumOS AI reduced our average incident response time by 64%. The predictive crowd intelligence is a game-changer for fan safety.' },
  { name: 'James Okonkwo', role: 'Chief Security Officer', avatar: 'https://i.pravatar.cc/80?img=15', quote: 'The real-time heatmap and AI recommendations let us act before situations escalate. We prevented three potential crowd surges in one match.' },
  { name: 'Maria Santos', role: 'Volunteer Coordinator', avatar: 'https://i.pravatar.cc/80?img=25', quote: 'Managing 150 volunteers used to be chaos. Now the AI assigns tasks automatically and the translation feature broke every language barrier.' },
];

const STATS = [
  { value: '82,500', label: 'Stadium Capacity' },
  { value: '150', label: 'Volunteers Managed' },
  { value: '12', label: 'Languages Supported' },
  { value: '<60s', label: 'Emergency Response' },
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-glow">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-slate-900 leading-tight">StadiumOS</p>
                <p className="text-xs text-primary-600 font-semibold leading-tight">AI Platform</p>
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Features</a>
              <a href="#architecture" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Architecture</a>
              <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition">Testimonials</a>
              <Link to="/dashboard" className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition">
                Launch Dashboard <ArrowRight size={15} />
              </Link>
            </div>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="md:hidden border-t border-slate-100 py-3 space-y-1">
              <a href="#features" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">Features</a>
              <a href="#architecture" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">Architecture</a>
              <a href="#testimonials" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg">Testimonials</a>
              <Link to="/dashboard" className="block px-3 py-2 text-sm font-semibold text-primary-600 hover:bg-primary-50 rounded-lg">Launch Dashboard →</Link>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-secondary-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1.5 text-sm font-semibold text-primary-700">
                <span className="flex h-2 w-2 rounded-full bg-secondary-500 animate-blink" />
                Live · FIFA World Cup 2026 · MetLife Stadium
              </div>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.05]">
                The AI Operating System<br />for <span className="gradient-text">FIFA World Cup 2026</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
                StadiumOS AI unifies crowd intelligence, indoor navigation, emergency response, and operations into a single command center — keeping 82,500 fans safe across 16 host cities.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/dashboard" className="group flex items-center gap-2 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 px-6 py-3.5 text-base font-semibold text-white shadow-glow hover:shadow-glow-lg transition">
                  Launch Dashboard
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
                </Link>
                <a href="#features" className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 hover:border-slate-300 transition">
                  Explore Features
                </a>
              </div>
              <div className="mt-10 flex items-center gap-6">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Stadium illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <StadiumIllustration />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-28 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Capabilities</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">Everything you need to run a world-class event</h2>
            <p className="mt-4 text-slate-600">Eight AI-powered modules working together to deliver a safe, seamless stadium experience.</p>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl bg-white p-6 shadow-glass border border-slate-100 hover:shadow-glass-lg transition"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.color} shadow-lg`}>
                  <f.icon size={24} className="text-white" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section id="architecture" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Architecture</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">Built on a modern, modular stack</h2>
            <p className="mt-4 text-slate-600">Real-time data flows from sensors, APIs, and AI models into a unified operations layer.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARCHITECTURE.map((a, i) => (
              <motion.div
                key={a.layer}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white overflow-hidden"
              >
                <div className="absolute top-4 right-4 text-xs font-bold text-slate-500">L{i + 1}</div>
                <a.icon size={28} className="text-primary-400" />
                <h3 className="mt-4 text-lg font-bold">{a.layer}</h3>
                <p className="mt-1 text-sm text-slate-400">{a.tech}</p>
                {i < ARCHITECTURE.length - 1 && (
                  <ChevronRight size={20} className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-slate-600" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 sm:py-28 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Trusted by professionals</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">What operators say</h2>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-2xl bg-white p-6 shadow-glass border border-slate-100"
              >
                <div className="flex gap-0.5 text-warning-500">
                  {[0, 1, 2, 3, 4].map((s) => <Star key={s} size={16} fill="currentColor" />)}
                </div>
                <p className="mt-4 text-slate-700 leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-xl object-cover" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-slate-900 p-10 sm:p-16 text-center">
            <div className="absolute inset-0 grid-pattern opacity-10" />
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-secondary-500/20 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to command the stadium?</h2>
              <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">Step into the operations center and experience AI-driven stadium management in real time.</p>
              <Link to="/dashboard" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-base font-bold text-primary-700 hover:bg-primary-50 transition shadow-lg">
                Launch Dashboard <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700">
                  <Sparkles size={18} className="text-white" />
                </div>
                <p className="text-lg font-extrabold text-slate-900">StadiumOS</p>
              </div>
              <p className="mt-3 text-sm text-slate-500">The AI Operating System for FIFA World Cup 2026.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Architecture', 'Dashboard', 'Analytics'] },
              { title: 'Modules', links: ['Crowd Intelligence', 'Navigation', 'Emergency', 'Translation'] },
              { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-sm font-bold text-slate-900">{col.title}</p>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-sm text-slate-500 hover:text-primary-600 transition">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-8">
            <p className="text-sm text-slate-400">© 2026 StadiumOS AI. Built for the beautiful game.</p>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <a href="#" className="hover:text-slate-600 transition">Privacy</a>
              <a href="#" className="hover:text-slate-600 transition">Terms</a>
              <a href="#" className="hover:text-slate-600 transition">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StadiumIllustration() {
  return (
    <div className="relative aspect-square max-w-lg mx-auto">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <radialGradient id="fieldL" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#065f46" stopOpacity="0.8" />
            </radialGradient>
            <linearGradient id="bowlL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          {/* Outer glow */}
          <circle cx="200" cy="200" r="195" fill="none" stroke="#2563eb" strokeWidth="0.5" opacity="0.2" />
          <circle cx="200" cy="200" r="180" fill="none" stroke="#2563eb" strokeWidth="0.5" opacity="0.3" />
          {/* Stadium bowl */}
          <ellipse cx="200" cy="200" rx="175" ry="150" fill="url(#bowlL)" stroke="#3b82f6" strokeWidth="1" opacity="0.9" />
          <ellipse cx="200" cy="200" rx="160" ry="135" fill="#0f172a" stroke="#475569" strokeWidth="0.5" />
          {/* Stands segments */}
          {Array.from({ length: 24 }).map((_, i) => {
            const a1 = (i / 24) * Math.PI * 2;
            const a2 = ((i + 1) / 24) * Math.PI * 2;
            const r1 = 135, r2 = 160;
            const x1 = 200 + Math.cos(a1) * r1, y1 = 200 + Math.sin(a1) * r1;
            const x2 = 200 + Math.cos(a2) * r1, y2 = 200 + Math.sin(a2) * r1;
            const x3 = 200 + Math.cos(a2) * r2, y3 = 200 + Math.sin(a2) * r2;
            const x4 = 200 + Math.cos(a1) * r2, y4 = 200 + Math.sin(a1) * r2;
            const heat = ['#ef4444', '#f59e0b', '#10b981'][i % 3];
            return <path key={i} d={`M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} Z`} fill={heat} opacity="0.12" stroke={heat} strokeWidth="0.3" opacity2="0.3" />;
          })}
          {/* Field */}
          <ellipse cx="200" cy="200" rx="110" ry="75" fill="url(#fieldL)" stroke="#10b981" strokeWidth="1.5" />
          <rect x="150" y="165" width="100" height="70" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="200" cy="200" r="14" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <circle cx="200" cy="200" r="3" fill="rgba(255,255,255,0.5)" />
          <line x1="200" y1="165" x2="200" y2="235" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
          {/* Gate markers */}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const x = 200 + Math.cos(a) * 172;
            const y = 200 + Math.sin(a) * 148;
            return <circle key={i} cx={x} cy={y} r="4" fill="#2563eb" stroke="#fff" strokeWidth="1" />;
          })}
        </svg>
      </motion.div>
      {/* Floating data badges */}
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-8 -left-4 rounded-xl bg-white shadow-glass-lg p-3 border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-danger-100 text-danger-600"><Siren size={16} /></div>
          <div>
            <p className="text-xs font-bold text-slate-900">7 Active Alerts</p>
            <p className="text-[10px] text-slate-400">Real-time</p>
          </div>
        </div>
      </motion.div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-24 -right-2 rounded-xl bg-white shadow-glass-lg p-3 border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-100 text-secondary-600"><Activity size={16} /></div>
          <div>
            <p className="text-xs font-bold text-slate-900">78% Density</p>
            <p className="text-[10px] text-slate-400">Live tracking</p>
          </div>
        </div>
      </motion.div>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: 1 }} className="absolute bottom-12 -left-2 rounded-xl bg-white shadow-glass-lg p-3 border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-primary-600"><Users size={16} /></div>
          <div>
            <p className="text-xs font-bold text-slate-900">150 Volunteers</p>
            <p className="text-[10px] text-slate-400">63% available</p>
          </div>
        </div>
      </motion.div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5.5, repeat: Infinity, delay: 0.5 }} className="absolute bottom-20 -right-3 rounded-xl bg-white shadow-glass-lg p-3 border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning-100 text-warning-600"><Languages size={16} /></div>
          <div>
            <p className="text-xs font-bold text-slate-900">12 Languages</p>
            <p className="text-[10px] text-slate-400">AI translation</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
