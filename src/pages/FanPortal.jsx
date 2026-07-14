import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, MapPin, Ticket, Navigation, Utensils, Heart, Bell,
  Languages, Sparkles, ArrowRight, Star, Clock, QrCode, Info
} from 'lucide-react';
import { GlassCard, KPICard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import { upcomingMatches, weather, STADIUM_SECTIONS } from '../data/mockData.js';

export default function FanPortal() {
  const [selectedDest, setSelectedDest] = useState(null);
  const match = upcomingMatches[0];

  const quickDests = [
    { label: 'My Seat', icon: Ticket, color: 'primary', detail: 'Section 112 · Seat A23' },
    { label: 'Nearest Food', icon: Utensils, color: 'warning', detail: 'Food Court North · 2 min' },
    { label: 'Restroom', icon: Navigation, color: 'secondary', detail: 'Block C · 1 min' },
    { label: 'Medical', icon: Heart, color: 'danger', detail: 'Medical Room 1 · 3 min' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Fan Portal</h1>
        <p className="text-sm text-slate-500 mt-1">Your personal stadium companion</p>
      </div>

      {/* Fan card with ticket */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="bg-gradient-to-br from-primary-700 via-primary-800 to-slate-900 p-6 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img src="https://i.pravatar.cc/80?img=33" alt="Fan" className="h-14 w-14 rounded-2xl ring-2 ring-white/20" />
              <div>
                <p className="text-xs text-primary-200 uppercase tracking-wide">Welcome back</p>
                <h2 className="text-xl font-extrabold">Wei Chen</h2>
                <p className="text-sm text-primary-100">Premium Member · Gold Tier</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge color="secondary" pulse>Checked In</Badge>
              <span className="text-sm text-primary-100">Gate B · 18:42</span>
            </div>
          </div>

          <div className="mt-5 grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white/10 backdrop-blur p-3.5">
              <p className="text-xs text-primary-200">Match</p>
              <p className="text-sm font-bold mt-0.5">{match.home} vs {match.away}</p>
              <p className="text-xs text-primary-100 mt-0.5">{match.date} · {match.time}</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur p-3.5">
              <p className="text-xs text-primary-200">Your Seat</p>
              <p className="text-sm font-bold mt-0.5">Section 112 · A23</p>
              <p className="text-xs text-primary-100 mt-0.5">North Stand</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur p-3.5">
              <p className="text-xs text-primary-200">Weather</p>
              <p className="text-sm font-bold mt-0.5">{weather.temp}°C · {weather.condition}</p>
              <p className="text-xs text-primary-100 mt-0.5">Wind {weather.wind} km/h</p>
            </div>
          </div>
        </div>

        {/* QR code strip */}
        <div className="flex items-center justify-between p-4 border-t border-dashed border-slate-200">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 text-white">
              <QrCode size={28} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Digital Ticket</p>
              <p className="text-xs text-slate-500">Scan at any gate for entry</p>
            </div>
          </div>
          <button className="flex items-center gap-1.5 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 transition">
            <Navigation size={15} /> Find My Seat
          </button>
        </div>
      </GlassCard>

      {/* Quick destinations */}
      <div>
        <SectionTitle title="Quick Navigation" subtitle="Tap to find your way" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickDests.map((d) => (
            <motion.button
              key={d.label}
              whileHover={{ y: -3 }}
              onClick={() => setSelectedDest(d)}
              className={`rounded-2xl p-4 text-left border transition ${
                selectedDest?.label === d.label ? 'border-primary-300 bg-primary-50' : 'border-slate-100 bg-white hover:shadow-glass'
              }`}
            >
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                d.color === 'primary' ? 'bg-primary-100 text-primary-600' :
                d.color === 'warning' ? 'bg-warning-100 text-warning-600' :
                d.color === 'secondary' ? 'bg-secondary-100 text-secondary-600' :
                'bg-danger-100 text-danger-600'
              }`}>
                <d.icon size={20} />
              </div>
              <p className="mt-3 text-sm font-bold text-slate-900">{d.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{d.detail}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Stadium info + services */}
      <div className="grid lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-5">
          <SectionTitle title="Stadium Services" subtitle="Everything at your fingertips" />
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { icon: Languages, title: 'Translation AI', desc: '12 languages · Voice & camera', color: 'bg-teal-100 text-teal-600' },
              { icon: Utensils, title: 'Food & Beverage', desc: '40 stalls · Pre-order available', color: 'bg-warning-100 text-warning-600' },
              { icon: Heart, title: 'Medical Assistance', desc: '5 teams · 3 min response', color: 'bg-danger-100 text-danger-600' },
              { icon: Info, title: 'Lost & Found', desc: 'Report or claim items', color: 'bg-primary-100 text-primary-600' },
              { icon: Bell, title: 'Match Alerts', desc: 'Real-time updates & reminders', color: 'bg-secondary-100 text-secondary-600' },
              { icon: Star, title: 'VIP Lounge', desc: 'Premium access & amenities', color: 'bg-warning-100 text-warning-600' },
            ].map((s) => (
              <div key={s.title} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3.5 hover:shadow-glass transition cursor-pointer">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${s.color}`}>
                  <s.icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">{s.title}</p>
                  <p className="text-xs text-slate-500">{s.desc}</p>
                </div>
                <ArrowRight size={15} className="text-slate-300" />
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="p-5">
            <SectionTitle title="Match countdown" subtitle="USA vs Mexico" />
            <div className="text-center py-4">
              <p className="text-4xl font-extrabold gradient-text">01:18:42</p>
              <p className="text-sm text-slate-400 mt-1">until kickoff</p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {['Hours', 'Minutes', 'Seconds'].map((t) => (
                <div key={t} className="rounded-xl bg-slate-50 py-2">
                  <p className="text-xs text-slate-400">{t}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
            <Sparkles size={24} className="text-white/80" />
            <p className="mt-2 text-sm font-bold">Need help?</p>
            <p className="text-xs text-primary-100 mt-1">Ask StadiumGPT anything — find your seat, order food, or get directions in your language.</p>
            <button className="mt-3 w-full rounded-xl bg-white py-2 text-sm font-bold text-primary-700 hover:bg-primary-50 transition">
              Ask AI Assistant
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
