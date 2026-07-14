import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Cpu, Activity, Navigation, Siren, Users,
  Languages, BarChart3, Bell, Settings, X, Sparkles, Shield
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const NAV = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/operations', label: 'Operations', icon: Cpu },
  { path: '/crowd', label: 'Crowd Intelligence', icon: Activity },
  { path: '/navigation', label: 'Indoor Navigation', icon: Navigation },
  { path: '/emergency', label: 'Emergency Center', icon: Siren },
  { path: '/volunteers', label: 'Volunteer Mgmt', icon: Users },
  { path: '/translation', label: 'Translation', icon: Languages },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/notifications', label: 'Notifications', icon: Bell },
  { path: '/settings', label: 'Settings', icon: Settings },
];

const EXTRA = [
  { path: '/fan', label: 'Fan Portal', icon: Users },
  { path: '/security', label: 'Security Portal', icon: Shield },
];

export default function Sidebar({ open, onClose }) {
  const { notifications, kpis } = useApp();
  const { pathname } = useLocation();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 transform bg-white border-r border-slate-100 transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <NavLink to="/dashboard" className="flex items-center gap-2.5">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-glow">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <p className="text-base font-extrabold text-slate-900 leading-tight">StadiumOS</p>
                <p className="text-xs text-primary-600 font-semibold leading-tight">AI Platform</p>
              </div>
            </NavLink>
            <button onClick={onClose} className="lg:hidden rounded-lg p-1 text-slate-400 hover:bg-slate-100">
              <X size={20} />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
            <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">Operations</p>
            {NAV.map((item) => {
              const active = pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose?.()}
                  className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition group ${
                    active ? 'text-primary-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-xl bg-primary-50"
                      transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                    />
                  )}
                  <item.icon size={19} className={`relative z-10 ${active ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span className="relative z-10 flex-1">{item.label}</span>
                  {item.path === '/notifications' && unreadCount > 0 && (
                    <span className="relative z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger-500 px-1.5 text-xs font-bold text-white">{unreadCount}</span>
                  )}
                  {item.path === '/emergency' && kpis.emergencyAlerts > 0 && (
                    <span className="relative z-10 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger-500 px-1.5 text-xs font-bold text-white animate-blink">{kpis.emergencyAlerts}</span>
                  )}
                </NavLink>
              );
            })}

            <p className="px-3 py-2 mt-3 text-xs font-bold uppercase tracking-wider text-slate-400">Portals</p>
            {EXTRA.map((item) => {
              const active = pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose?.()}
                  className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition group ${
                    active ? 'text-primary-700 bg-primary-50' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <item.icon size={19} className={active ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Live status footer */}
          <div className="border-t border-slate-100 p-4">
            <div className="rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-3.5 text-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">System Status</span>
                <span className="flex items-center gap-1.5 text-xs font-bold text-secondary-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary-400 animate-blink" /> LIVE
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-slate-400">MetLife Stadium</span>
                <span className="text-slate-300">USA vs MEX</span>
              </div>
              <div className="mt-1 text-xs text-slate-400">FIFA World Cup 2026</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
