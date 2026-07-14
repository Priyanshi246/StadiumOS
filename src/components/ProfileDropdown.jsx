import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, User, Settings, LogOut, Bell, CircleUser } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function ProfileDropdown() {
  const { user } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-xl p-1.5 pr-2 hover:bg-slate-100 transition"
      >
        <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-lg object-cover" />
        <div className="hidden sm:block text-left">
          <p className="text-sm font-semibold text-slate-800 leading-tight">{user.name}</p>
          <p className="text-xs text-slate-400 leading-tight">{user.role}</p>
        </div>
        <ChevronDown size={16} className="text-slate-400" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-60 rounded-2xl bg-white shadow-glass-lg border border-slate-100 overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 p-4">
              <img src={user.avatar} alt={user.name} className="h-11 w-11 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-bold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
            </div>
            <div className="p-2">
              {[
                { icon: CircleUser, label: 'My Profile' },
                { icon: Bell, label: 'Notifications' },
                { icon: Settings, label: 'Settings' },
              ].map((item) => (
                <button key={item.label} className="flex w-full items-center gap-3 rounded-lg p-2.5 text-sm text-slate-700 hover:bg-slate-50 transition">
                  <item.icon size={17} className="text-slate-400" />
                  {item.label}
                </button>
              ))}
              <div className="my-1 h-px bg-slate-100" />
              <button className="flex w-full items-center gap-3 rounded-lg p-2.5 text-sm text-danger-600 hover:bg-danger-50 transition">
                <LogOut size={17} />
                Sign out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
