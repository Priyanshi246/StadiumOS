import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_NAMES = {
  '/dashboard': 'Dashboard',
  '/operations': 'Operations',
  '/crowd': 'Crowd Intelligence',
  '/navigation': 'Indoor Navigation',
  '/emergency': 'Emergency Center',
  '/volunteers': 'Volunteers',
  '/translation': 'Translation',
  '/analytics': 'Analytics',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
  '/fan': 'Fan Portal',
  '/security': 'Security Portal',
};

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav className="flex items-center gap-1.5 text-sm">
      <Link to="/dashboard" className="flex items-center gap-1 text-slate-400 hover:text-primary-600 transition">
        <Home size={14} />
      </Link>
      {segments.map((seg, i) => {
        const path = '/' + segments.slice(0, i + 1).join('/');
        const name = ROUTE_NAMES[path] || seg.charAt(0).toUpperCase() + seg.slice(1);
        const isLast = i === segments.length - 1;
        return (
          <span key={path} className="flex items-center gap-1.5">
            <ChevronRight size={14} className="text-slate-300" />
            {isLast ? (
              <span className="font-semibold text-slate-700">{name}</span>
            ) : (
              <Link to={path} className="text-slate-400 hover:text-primary-600 transition">{name}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
