import { useApp } from '../context/AppContext.jsx';
import { Menu, Search, Bell, Command, Sparkles, AlertTriangle, Clock } from 'lucide-react';
import Breadcrumb from './Breadcrumb.jsx';
import ProfileDropdown from './ProfileDropdown.jsx';

export default function Topbar({ onMenuClick }) {
  const { setCommandOpen, setNotifOpen, setGptOpen, notifications, kpis } = useApp();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-100 bg-white/80 backdrop-blur-xl px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition">
          <Menu size={20} />
        </button>
        <Breadcrumb />
      </div>

      <div className="flex items-center gap-2">
        {/* Search trigger */}
        <button
          onClick={() => setCommandOpen(true)}
          className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-400 hover:border-slate-300 transition w-56"
        >
          <Search size={15} />
          <span className="flex-1 text-left">Search...</span>
          <kbd className="flex items-center gap-0.5 rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-500">
            <Command size={10} />K
          </kbd>
        </button>

        {/* Mobile search */}
        <button onClick={() => setCommandOpen(true)} className="sm:hidden rounded-xl p-2 text-slate-600 hover:bg-slate-100 transition">
          <Search size={19} />
        </button>

        {/* Live clock */}
        <div className="hidden md:flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600">
          <Clock size={14} className="text-slate-400" />
          <span className="tabular-nums">{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>

        {/* Emergency indicator */}
        {kpis.emergencyAlerts > 0 && (
          <div className="hidden md:flex items-center gap-1.5 rounded-xl bg-danger-50 px-3 py-2 text-sm font-semibold text-danger-600">
            <AlertTriangle size={14} className="animate-blink" />
            {kpis.emergencyAlerts} Active
          </div>
        )}

        {/* Notifications */}
        <button
          onClick={() => setNotifOpen(true)}
          className="relative rounded-xl p-2 text-slate-600 hover:bg-slate-100 transition"
        >
          <Bell size={19} />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-500 px-1 text-xs font-bold text-white">
              {unread}
            </span>
          )}
        </button>

        {/* GPT trigger */}
        <button
          onClick={() => setGptOpen(true)}
          className="hidden lg:flex items-center gap-1.5 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 px-3 py-2 text-sm font-semibold text-white hover:shadow-glow transition"
        >
          <Sparkles size={15} /> Ask AI
        </button>

        <ProfileDropdown />
      </div>
    </header>
  );
}
