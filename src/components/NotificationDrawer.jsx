import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, AlertTriangle, Activity, Shield, Cpu, CloudRain, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { Badge } from './ui.jsx';

const catIcon = {
  crowd: Activity,
  medical: AlertTriangle,
  security: Shield,
  operations: Cpu,
  ai: Sparkles,
  weather: CloudRain,
};

const catColor = {
  crowd: 'primary',
  medical: 'danger',
  security: 'danger',
  operations: 'secondary',
  ai: 'warning',
  weather: 'warning',
};

export default function NotificationDrawer() {
  const { notifOpen, setNotifOpen, notifications, setNotifications } = useApp();

  const unread = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <AnimatePresence>
      {notifOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-slate-900/20"
            onClick={() => setNotifOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 240 }}
            className="fixed right-0 top-0 z-[111] h-full w-full max-w-md bg-white shadow-glass-lg flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div className="flex items-center gap-2">
                <Bell size={20} className="text-primary-600" />
                <h3 className="text-lg font-bold text-slate-900">Notifications</h3>
                {unread > 0 && <Badge color="danger" pulse>{unread} new</Badge>}
              </div>
              <button onClick={() => setNotifOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 transition">
                <X size={20} />
              </button>
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-50">
              <span className="text-xs text-slate-400">{notifications.length} total</span>
              <button onClick={markAllRead} className="text-xs font-semibold text-primary-600 hover:text-primary-700 transition">
                Mark all read
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-1">
              {notifications.map((n) => {
                const Icon = catIcon[n.category] || Bell;
                const color = catColor[n.category] || 'slate';
                return (
                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex gap-3 rounded-xl p-3 transition cursor-pointer ${
                      n.read ? 'bg-white' : 'bg-primary-50/50'
                    } hover:bg-slate-50`}
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      color === 'danger' ? 'bg-danger-100 text-danger-600' :
                      color === 'warning' ? 'bg-warning-100 text-warning-600' :
                      color === 'secondary' ? 'bg-secondary-100 text-secondary-600' :
                      'bg-primary-100 text-primary-600'
                    }`}>
                      <Icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${n.read ? 'text-slate-600' : 'font-semibold text-slate-900'}`}>{n.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400">{n.time}</span>
                        {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
