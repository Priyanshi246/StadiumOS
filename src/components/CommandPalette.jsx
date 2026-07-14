import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Command, ArrowRight, LayoutDashboard, Activity, Navigation, Siren, Users, Languages, BarChart3, Bell, Settings, Cpu } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, desc: 'Overview & KPIs' },
  { path: '/operations', label: 'Operations Center', icon: Cpu, desc: 'Mission control' },
  { path: '/crowd', label: 'Crowd Intelligence', icon: Activity, desc: 'Heatmaps & density' },
  { path: '/navigation', label: 'Indoor Navigation', icon: Navigation, desc: 'Wayfinding' },
  { path: '/emergency', label: 'Emergency Center', icon: Siren, desc: 'SOS & incidents' },
  { path: '/volunteers', label: 'Volunteer Management', icon: Users, desc: 'Tasks & deployment' },
  { path: '/translation', label: 'Translation', icon: Languages, desc: 'AI translation' },
  { path: '/analytics', label: 'Analytics', icon: BarChart3, desc: 'Charts & reports' },
  { path: '/notifications', label: 'Notifications', icon: Bell, desc: 'Alert feed' },
  { path: '/settings', label: 'Settings', icon: Settings, desc: 'Preferences' },
];

export default function CommandPalette() {
  const { commandOpen, setCommandOpen } = useApp();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();

  const filtered = NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      }
      if (commandOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelected((s) => Math.min(filtered.length - 1, s + 1));
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelected((s) => Math.max(0, s - 1));
        }
        if (e.key === 'Enter' && filtered[selected]) {
          navigate(filtered[selected].path);
          setCommandOpen(false);
          setQuery('');
        }
        if (e.key === 'Escape') setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [commandOpen, setCommandOpen, filtered, selected, navigate]);

  useEffect(() => { setSelected(0); }, [query]);

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-start justify-center pt-[15vh] px-4"
        >
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setCommandOpen(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-xl rounded-2xl bg-white shadow-glass-lg overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-slate-100 p-4">
              <Search size={20} className="text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, actions..."
                className="flex-1 text-base outline-none bg-transparent text-slate-900 placeholder:text-slate-400"
              />
              <kbd className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">ESC</kbd>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-400">No results found</p>
              )}
              {filtered.map((item, i) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => { navigate(item.path); setCommandOpen(false); setQuery(''); }}
                    onMouseEnter={() => setSelected(i)}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                      selected === i ? 'bg-primary-50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      selected === i ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Icon size={17} />
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${selected === i ? 'text-primary-700' : 'text-slate-800'}`}>{item.label}</p>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                    {selected === i && <ArrowRight size={16} className="text-primary-500" />}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Command size={12} /> + K to toggle
              </span>
              <span>Navigate with ↑↓</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
