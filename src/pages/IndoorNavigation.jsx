import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Navigation, Search, MapPin, Utensils, Bath, Car, Heart,
  DoorOpen, Star, ShoppingBag, CreditCard, Info, Accessibility,
  Route, Clock, Users, Sparkles, ChevronRight, Footprints
} from 'lucide-react';
import { GlassCard, SectionTitle, Badge, ProgressBar } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';

const POI_CATEGORIES = [
  { id: 'seat', label: 'Seat Finder', icon: MapPin, color: 'primary' },
  { id: 'food', label: 'Food Court', icon: Utensils, color: 'warning' },
  { id: 'washroom', label: 'Washroom', icon: Bath, color: 'secondary' },
  { id: 'parking', label: 'Parking', icon: Car, color: 'primary' },
  { id: 'medical', label: 'Medical Room', icon: Heart, color: 'danger' },
  { id: 'exit', label: 'Emergency Exit', icon: DoorOpen, color: 'danger' },
  { id: 'vip', label: 'VIP Lounge', icon: Star, color: 'warning' },
  { id: 'shop', label: 'Merchandise', icon: ShoppingBag, color: 'secondary' },
  { id: 'atm', label: 'ATM', icon: CreditCard, color: 'primary' },
  { id: 'info', label: 'Info Desk', icon: Info, color: 'primary' },
];

const ROUTE_TYPES = [
  { id: 'shortest', label: 'Shortest Path', icon: Footprints, desc: 'Fastest route' },
  { id: 'alternative', label: 'Alternative', icon: Route, desc: 'Secondary route' },
  { id: 'least-crowded', label: 'Least Crowded', icon: Users, desc: 'Avoid congestion' },
  { id: 'accessible', label: 'Wheelchair Accessible', icon: Accessibility, desc: 'Elevator routes' },
];

export default function IndoorNavigation() {
  const { mock } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('seat');
  const [destination, setDestination] = useState(mock.navigationPOIs[0]);
  const [routeType, setRouteType] = useState('shortest');
  const [search, setSearch] = useState('');

  const pois = mock.navigationPOIs;
  const filteredPois = search
    ? pois.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    : pois.filter((p) => p.category === selectedCategory);

  // Generate SVG path from center (entrance) to destination
  const path = useMemo(() => {
    const startX = 50, startY = 60;
    const endX = destination.x, endY = destination.y;
    const midX = (startX + endX) / 2;
    const midY = startY - 5;
    let d = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;
    let color = '#2563eb';
    if (routeType === 'alternative') {
      const altMidX = midX + 15;
      d = `M ${startX} ${startY} Q ${altMidX} ${midY - 8} ${endX} ${endY}`;
      color = '#10b981';
    } else if (routeType === 'least-crowded') {
      const altMidX = midX - 12;
      d = `M ${startX} ${startY} Q ${altMidX} ${midY + 5} ${endX} ${endY}`;
      color = '#f59e0b';
    } else if (routeType === 'accessible') {
      d = `M ${startX} ${startY} L ${startX} ${endY} L ${endX} ${endY}`;
      color = '#8b5cf6';
    }
    const distance = Math.round(Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)) * 3);
    const time = Math.max(2, Math.round(distance / 20));
    return { d, color, distance: `${distance}m`, time: `${time} min` };
  }, [destination, routeType]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Indoor Navigation</h1>
        <p className="text-sm text-slate-500 mt-1">AI-powered wayfinding with real-time crowd-aware routing</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Left panel: search + categories */}
        <div className="space-y-4">
          <GlassCard className="p-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search destination..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition"
              />
            </div>
          </GlassCard>

          <GlassCard className="p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-3">Categories</p>
            <div className="grid grid-cols-2 gap-2">
              {POI_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id && !search;
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); setSearch(''); }}
                    className={`flex flex-col items-center gap-1.5 rounded-xl p-3 text-center transition ${
                      active ? 'bg-primary-50 ring-2 ring-primary-200' : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <cat.icon size={20} className={active ? 'text-primary-600' : 'text-slate-500'} />
                    <span className={`text-xs font-medium ${active ? 'text-primary-700' : 'text-slate-600'}`}>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard className="p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-3">Destinations</p>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {filteredPois.map((poi) => (
                <button
                  key={poi.id}
                  onClick={() => setDestination(poi)}
                  className={`flex w-full items-center gap-2.5 rounded-lg p-2.5 text-left text-sm transition ${
                    destination.id === poi.id ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <MapPin size={15} className={destination.id === poi.id ? 'text-primary-600' : 'text-slate-400'} />
                  <span className="flex-1 truncate">{poi.name}</span>
                  {destination.id === poi.id && <ChevronRight size={14} className="text-primary-500" />}
                </button>
              ))}
              {filteredPois.length === 0 && (
                <p className="py-4 text-center text-xs text-slate-400">No destinations found</p>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Center: map */}
        <div className="lg:col-span-2">
          <GlassCard className="p-5">
            <SectionTitle title="Stadium Floor Map" subtitle={`Route to ${destination.name}`} action={<Badge color="primary" pulse>Navigating</Badge>} />
            <div className="relative w-full overflow-hidden rounded-2xl bg-slate-900" style={{ height: 480 }}>
              <svg viewBox="0 0 100 70" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <pattern id="navGrid" width="5" height="5" patternUnits="userSpaceOnUse">
                    <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.2" />
                  </pattern>
                  <radialGradient id="navField" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#065f46" stopOpacity="0.5" />
                  </radialGradient>
                </defs>
                <rect width="100" height="70" fill="url(#navGrid)" />
                {/* Stadium structure */}
                <ellipse cx="50" cy="35" rx="46" ry="32" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
                <ellipse cx="50" cy="35" rx="42" ry="28" fill="#0f172a" stroke="#475569" strokeWidth="0.3" />
                <ellipse cx="50" cy="35" rx="26" ry="17" fill="url(#navField)" stroke="#10b981" strokeWidth="0.4" />
                <rect x="38" y="28" width="24" height="14" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.2" />

                {/* Concourse paths (faint) */}
                <ellipse cx="50" cy="35" rx="36" ry="24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" strokeDasharray="1 1" />
                <line x1="50" y1="11" x2="50" y2="59" stroke="rgba(255,255,255,0.04)" strokeWidth="0.2" strokeDasharray="1 1" />
                <line x1="8" y1="35" x2="92" y2="35" stroke="rgba(255,255,255,0.04)" strokeWidth="0.2" strokeDasharray="1 1" />

                {/* Animated route */}
                <motion.path
                  d={path.d}
                  fill="none"
                  stroke={path.color}
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeDasharray="2 1.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.8, ease: 'easeInOut' }}
                />
                {/* Moving dot along path */}
                <motion.circle r="1.2" fill={path.color}>
                  <animateMotion dur="4s" repeatCount="indefinite" path={path.d} />
                </motion.circle>

                {/* Start point */}
                <circle cx="50" cy="60" r="2" fill="#2563eb" stroke="#fff" strokeWidth="0.3" />
                <text x="50" y="64" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="1.8" fontFamily="Inter">You</text>

                {/* Destination */}
                <g>
                  <motion.circle
                    cx={destination.x} cy={destination.y} r="4"
                    fill={path.color} opacity="0.2"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <circle cx={destination.x} cy={destination.y} r="1.8" fill={path.color} stroke="#fff" strokeWidth="0.4" />
                  <text x={destination.x} y={destination.y - 3} textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="1.8" fontFamily="Inter" fontWeight="bold">
                    {destination.name.split(' ')[0]}
                  </text>
                </g>

                {/* Other POIs */}
                {pois.filter((p) => p.id !== destination.id).map((poi) => (
                  <circle key={poi.id} cx={poi.x} cy={poi.y} r="0.8" fill="rgba(255,255,255,0.2)" />
                ))}
              </svg>

              {/* Route info overlay */}
              <div className="absolute top-3 left-3 rounded-xl bg-white/95 backdrop-blur p-3 shadow-glass">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Footprints size={16} className="text-primary-600" />
                    <div>
                      <p className="text-xs text-slate-400">Distance</p>
                      <p className="text-sm font-bold text-slate-900">{path.distance}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-primary-600" />
                    <div>
                      <p className="text-xs text-slate-400">ETA</p>
                      <p className="text-sm font-bold text-slate-900">{path.time}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right: route options */}
        <div className="space-y-4">
          <GlassCard className="p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400 mb-3">Route Options</p>
            <div className="space-y-2">
              {ROUTE_TYPES.map((rt) => {
                const active = routeType === rt.id;
                return (
                  <button
                    key={rt.id}
                    onClick={() => setRouteType(rt.id)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                      active ? 'bg-primary-50 ring-2 ring-primary-200' : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <rt.icon size={18} className={active ? 'text-primary-600 mt-0.5' : 'text-slate-400 mt-0.5'} />
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${active ? 'text-primary-700' : 'text-slate-800'}`}>{rt.label}</p>
                      <p className="text-xs text-slate-400">{rt.desc}</p>
                    </div>
                    {active && <div className="h-2 w-2 rounded-full bg-primary-500 mt-1.5" />}
                  </button>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-primary-600" />
              <p className="text-sm font-bold text-slate-900">AI Route Advisor</p>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The <span className="font-semibold text-slate-900">least crowded path</span> via West concourse adds 40m but avoids the Gate B congestion zone (94% density). Recommended for families with children.
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Crowd along route</span>
                <span className="font-semibold text-secondary-600">Low</span>
              </div>
              <ProgressBar value={28} color="secondary" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Accessibility</span>
                <span className="font-semibold text-primary-600">{routeType === 'accessible' ? 'Yes' : 'Partial'}</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-4 bg-gradient-to-br from-primary-600 to-primary-700 text-white">
            <Navigation size={24} className="text-white/80" />
            <p className="mt-2 text-sm font-bold">Turn-by-turn directions</p>
            <ol className="mt-3 space-y-2 text-xs text-primary-50">
              <li className="flex gap-2"><span className="font-bold">1.</span> Head north from main concourse</li>
              <li className="flex gap-2"><span className="font-bold">2.</span> Turn right at Section 110</li>
              <li className="flex gap-2"><span className="font-bold">3.</span> Continue past Food Court North</li>
              <li className="flex gap-2"><span className="font-bold">4.</span> Arrive at {destination.name}</li>
            </ol>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
