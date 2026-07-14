import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell, AlertTriangle, Activity, Shield, Cpu, CloudRain, Sparkles,
  Check, CheckCheck, Filter, Trash2, Settings as SettingsIcon
} from 'lucide-react';
import { GlassCard, SectionTitle, Badge, Skeleton } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';

const catIcon = {
  crowd: Activity, medical: AlertTriangle, security: Shield,
  operations: Cpu, ai: Sparkles, weather: CloudRain,
};
const catColor = {
  crowd: 'primary', medical: 'danger', security: 'danger',
  operations: 'secondary', ai: 'warning', weather: 'warning',
};

export default function Notifications() {
  const { notifications, setNotifications } = useApp();
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All', count: notifications.length },
    { id: 'unread', label: 'Unread', count: notifications.filter((n) => !n.read).length },
    { id: 'high', label: 'High Priority', count: notifications.filter((n) => n.priority === 'high').length },
    { id: 'crowd', label: 'Crowd', count: notifications.filter((n) => n.category === 'crowd').length },
    { id: 'medical', label: 'Medical', count: notifications.filter((n) => n.category === 'medical').length },
    { id: 'security', label: 'Security', count: notifications.filter((n) => n.category === 'security').length },
  ];

  const filtered = filter === 'unread'
    ? notifications.filter((n) => !n.read)
    : filter === 'high'
    ? notifications.filter((n) => n.priority === 'high')
    : filter === 'all'
    ? notifications
    : notifications.filter((n) => n.category === filter);

  const markAll = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markOne = (id) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  const clearAll = () => setNotifications([]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Notifications</h1>
          <p className="text-sm text-slate-500 mt-1">{notifications.filter((n) => !n.read).length} unread · {notifications.length} total</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={markAll} className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition">
            <CheckCheck size={15} /> Mark all read
          </button>
          <button onClick={clearAll} className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition">
            <Trash2 size={15} /> Clear all
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filters sidebar */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400 px-2 mb-2">Filters</p>
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                filter === f.id ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{f.label}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${filter === f.id ? 'bg-white/20' : 'bg-slate-100'}`}>{f.count}</span>
            </button>
          ))}
          <div className="pt-3">
            <button className="flex w-full items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 transition">
              <SettingsIcon size={15} /> Notification settings
            </button>
          </div>
        </div>

        {/* Notification list */}
        <GlassCard className="lg:col-span-3 p-5">
          <div className="space-y-1.5">
            {filtered.length === 0 && (
              <div className="py-16 text-center">
                <Bell size={40} className="mx-auto text-slate-300" />
                <p className="mt-3 text-sm text-slate-400">No notifications in this filter</p>
              </div>
            )}
            {filtered.map((n, i) => {
              const Icon = catIcon[n.category] || Bell;
              const color = catColor[n.category] || 'slate';
              return (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => markOne(n.id)}
                  className={`flex items-start gap-3 rounded-xl p-3.5 cursor-pointer transition border ${
                    n.read ? 'bg-white border-slate-100' : 'bg-primary-50/50 border-primary-100'
                  } hover:shadow-glass`}
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    color === 'danger' ? 'bg-danger-100 text-danger-600' :
                    color === 'warning' ? 'bg-warning-100 text-warning-600' :
                    color === 'secondary' ? 'bg-secondary-100 text-secondary-600' :
                    'bg-primary-100 text-primary-600'
                  }`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-sm ${n.read ? 'text-slate-600' : 'font-bold text-slate-900'}`}>{n.title}</p>
                      <span className="text-xs text-slate-400 shrink-0">{n.time}</span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <Badge color={color}>{n.category}</Badge>
                      {n.priority === 'high' && <Badge color="danger" pulse>high priority</Badge>}
                      {!n.read && <span className="h-2 w-2 rounded-full bg-primary-500" />}
                      {n.read && <Check size={13} className="text-slate-300" />}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
