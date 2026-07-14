import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, User, AlertTriangle, CheckCircle2, Activity } from 'lucide-react';
import { Badge } from './ui.jsx';

const iconMap = {
  medical: Activity,
  security: AlertTriangle,
  fire: AlertTriangle,
  'lost-child': User,
  'crowd-surge': AlertTriangle,
  faint: Activity,
  theft: AlertTriangle,
  fight: AlertTriangle,
};

const sevColor = {
  critical: 'danger',
  high: 'danger',
  medium: 'warning',
  low: 'secondary',
};

export default function Timeline({ items, compact = false }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-200" />
      <div className="space-y-1">
        <AnimatePresence initial={false}>
          {items.map((item, i) => {
            const Icon = iconMap[item.type] || Activity;
            const sc = sevColor[item.severity] || 'slate';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="relative flex gap-3 rounded-xl p-2 hover:bg-slate-50 transition"
              >
                <div className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  sc === 'danger' ? 'bg-danger-100 text-danger-600' :
                  sc === 'warning' ? 'bg-warning-100 text-warning-600' :
                  'bg-secondary-100 text-secondary-600'
                }`}>
                  <Icon size={15} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">{item.label}</p>
                    <Badge color={sc} pulse={item.status === 'active'}>{item.status}</Badge>
                  </div>
                  {!compact && <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.description}</p>}
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><MapPin size={11} />{item.location}</span>
                    <span className="flex items-center gap-1"><Clock size={11} />{timeAgo(item.time)}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  return `${hr}h ago`;
}
