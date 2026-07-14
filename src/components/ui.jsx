import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function GlassCard({ children, className = '', hover = true, onClick, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -2, transition: { duration: 0.2 } } : undefined}
      onClick={onClick}
      className={`glass rounded-2xl shadow-glass ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function KPICard({ title, value, icon: Icon, trend, trendValue, color = 'primary', subtitle, alert }) {
  const colorMap = {
    primary: { bg: 'bg-primary-50', text: 'text-primary-600', ring: 'ring-primary-100' },
    secondary: { bg: 'bg-secondary-50', text: 'text-secondary-600', ring: 'ring-secondary-100' },
    danger: { bg: 'bg-danger-50', text: 'text-danger-600', ring: 'ring-danger-100' },
    warning: { bg: 'bg-warning-50', text: 'text-warning-600', ring: 'ring-warning-100' },
  };
  const c = colorMap[color] || colorMap.primary;

  return (
    <GlassCard className="p-5 relative overflow-hidden">
      {alert && (
        <span className="absolute top-3 right-3 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-danger-400 opacity-75 animate-ping" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-danger-500" />
        </span>
      )}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 tracking-tight">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.bg} ${c.text} ring-4 ${c.ring}`}>
          <Icon size={22} />
        </div>
      </div>
      {trend !== undefined && (
        <div className="mt-3 flex items-center gap-1.5">
          {trend === 'up' ? (
            <TrendingUp size={14} className="text-secondary-600" />
          ) : (
            <TrendingDown size={14} className="text-danger-600" />
          )}
          <span className={`text-xs font-semibold ${trend === 'up' ? 'text-secondary-600' : 'text-danger-600'}`}>
            {trendValue}
          </span>
          <span className="text-xs text-slate-400">vs last hour</span>
        </div>
      )}
    </GlassCard>
  );
}

export function StatCard({ title, value, icon: Icon, color = 'slate', suffix = '' }) {
  const colorMap = {
    primary: 'text-primary-600 bg-primary-50',
    secondary: 'text-secondary-600 bg-secondary-50',
    danger: 'text-danger-600 bg-danger-50',
    warning: 'text-warning-600 bg-warning-50',
    slate: 'text-slate-600 bg-slate-100',
  };
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4">
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorMap[color]}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xl font-bold text-slate-900">{value}{suffix}</p>
        <p className="text-xs text-slate-500">{title}</p>
      </div>
    </div>
  );
}

export function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Badge({ children, color = 'slate', pulse = false }) {
  const colorMap = {
    primary: 'bg-primary-100 text-primary-700',
    secondary: 'bg-secondary-100 text-secondary-700',
    danger: 'bg-danger-100 text-danger-700',
    warning: 'bg-warning-100 text-warning-700',
    slate: 'bg-slate-100 text-slate-600',
    green: 'bg-secondary-100 text-secondary-700',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${colorMap[color]}`}>
      {pulse && <span className="h-1.5 w-1.5 rounded-full bg-current animate-blink" />}
      {children}
    </span>
  );
}

export function ProgressBar({ value, color = 'primary', className = '' }) {
  const colorMap = {
    primary: 'bg-primary-600',
    secondary: 'bg-secondary-600',
    danger: 'bg-danger-600',
    warning: 'bg-warning-500',
  };
  return (
    <div className={`h-2 w-full rounded-full bg-slate-100 overflow-hidden ${className}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`h-full rounded-full ${colorMap[color]}`}
      />
    </div>
  );
}

export function Skeleton({ className = '' }) {
  return <div className={`skeleton rounded-lg ${className}`} />;
}

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
