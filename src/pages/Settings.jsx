import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon, User, Bell, Shield, Palette, Globe, Cpu, Sparkles,
  Check, Moon, Sun, Volume2, Smartphone
} from 'lucide-react';
import { GlassCard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative h-6 w-11 rounded-full transition ${enabled ? 'bg-primary-600' : 'bg-slate-200'}`}
    >
      <motion.span
        layout
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow"
        style={{ left: enabled ? '22px' : '2px' }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      />
    </button>
  );
}

function SettingRow({ icon: Icon, title, desc, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-slate-100 last:border-0">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
          <Icon size={17} />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">{title}</p>
          <p className="text-xs text-slate-400">{desc}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const { user } = useApp();
  const [settings, setSettings] = useState({
    pushNotif: true,
    emailNotif: true,
    emergencyAlerts: true,
    crowdAlerts: true,
    aiRecommendations: true,
    voiceAssistant: false,
    autoRefresh: true,
    darkMode: false,
    soundEffects: true,
    mobileAlerts: true,
  });

  const update = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your preferences and platform configuration</p>
      </div>

      {/* Profile */}
      <GlassCard className="p-5">
        <SectionTitle title="Profile" subtitle="Your account information" />
        <div className="flex flex-wrap items-center gap-4">
          <img src={user.avatar} alt={user.name} className="h-20 w-20 rounded-2xl object-cover" />
          <div className="flex-1">
            <p className="text-lg font-bold text-slate-900">{user.name}</p>
            <p className="text-sm text-slate-500">{user.email}</p>
            <p className="text-sm text-primary-600 font-medium mt-0.5">{user.role}</p>
          </div>
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">Edit Profile</button>
        </div>
      </GlassCard>

      {/* Notifications */}
      <GlassCard className="p-5">
        <SectionTitle title="Notifications" subtitle="Alert preferences" action={<Bell size={18} className="text-primary-600" />} />
        <SettingRow icon={Bell} title="Push Notifications" desc="Real-time alerts in your browser">
          <Toggle enabled={settings.pushNotif} onChange={() => update('pushNotif')} />
        </SettingRow>
        <SettingRow icon={Sparkles} title="Email Notifications" desc="Daily summary reports">
          <Toggle enabled={settings.emailNotif} onChange={() => update('emailNotif')} />
        </SettingRow>
        <SettingRow icon={Shield} title="Emergency Alerts" desc="Critical incident notifications">
          <Toggle enabled={settings.emergencyAlerts} onChange={() => update('emergencyAlerts')} />
        </SettingRow>
        <SettingRow icon={Cpu} title="Crowd Alerts" desc="Density threshold warnings">
          <Toggle enabled={settings.crowdAlerts} onChange={() => update('crowdAlerts')} />
        </SettingRow>
        <SettingRow icon={Sparkles} title="AI Recommendations" desc="Smart suggestions from StadiumGPT">
          <Toggle enabled={settings.aiRecommendations} onChange={() => update('aiRecommendations')} />
        </SettingRow>
        <SettingRow icon={Smartphone} title="Mobile Alerts" desc="SMS for critical events">
          <Toggle enabled={settings.mobileAlerts} onChange={() => update('mobileAlerts')} />
        </SettingRow>
      </GlassCard>

      {/* AI & Voice */}
      <GlassCard className="p-5">
        <SectionTitle title="AI & Voice" subtitle="StadiumGPT configuration" action={<Cpu size={18} className="text-primary-600" />} />
        <SettingRow icon={Volume2} title="Voice Assistant" desc="Enable voice commands for StadiumGPT">
          <Toggle enabled={settings.voiceAssistant} onChange={() => update('voiceAssistant')} />
        </SettingRow>
        <SettingRow icon={Cpu} title="Auto-Refresh Data" desc="Update dashboard every 8 seconds">
          <Toggle enabled={settings.autoRefresh} onChange={() => update('autoRefresh')} />
        </SettingRow>
        <SettingRow icon={Volume2} title="Sound Effects" desc="Audio feedback for alerts">
          <Toggle enabled={settings.soundEffects} onChange={() => update('soundEffects')} />
        </SettingRow>
      </GlassCard>

      {/* Appearance */}
      <GlassCard className="p-5">
        <SectionTitle title="Appearance" subtitle="Display preferences" action={<Palette size={18} className="text-primary-600" />} />
        <SettingRow icon={Moon} title="Dark Mode" desc="Use dark theme (coming soon)">
          <Toggle enabled={settings.darkMode} onChange={() => update('darkMode')} />
        </SettingRow>
        <div className="py-3.5 border-b border-slate-100">
          <p className="text-sm font-semibold text-slate-800 mb-3">Accent Color</p>
          <div className="flex gap-2">
            {['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map((c, i) => (
              <button key={c} className={`h-9 w-9 rounded-xl transition ${i === 0 ? 'ring-2 ring-offset-2 ring-primary-400' : 'hover:scale-110'}`} style={{ background: c }}>
                {i === 0 && <Check size={16} className="text-white mx-auto" />}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* System info */}
      <GlassCard className="p-5">
        <SectionTitle title="System Information" subtitle="Platform status" />
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { label: 'API Status', value: 'Operational', color: 'secondary' },
            { label: 'AI Engine', value: 'Online', color: 'secondary' },
            { label: 'Data Pipeline', value: 'Streaming', color: 'secondary' },
            { label: 'Map Service', value: 'Active', color: 'secondary' },
          ].map((s) => (
            <div key={s.label} className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
              <span className="text-sm text-slate-600">{s.label}</span>
              <Badge color={s.color} pulse>{s.value}</Badge>
            </div>
          ))}
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-slate-600">System Health</span>
            <span className="text-sm font-bold text-secondary-600">98%</span>
          </div>
          <ProgressBar value={98} color="secondary" />
        </div>
      </GlassCard>
    </div>
  );
}
