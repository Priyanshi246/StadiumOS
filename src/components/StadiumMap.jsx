import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Thermometer, Eye, Maximize2 } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

// A custom interactive stadium floor map rendered as SVG with heatmap overlay.
// Reused across Dashboard, Crowd Intelligence, Indoor Navigation, and Operations.
export default function StadiumMap({ showHeatmap = true, showGates = true, height = 380, onGateClick, highlightPOI, path = null }) {
  const { gates } = useApp();
  const [overlay, setOverlay] = useState('heatmap');
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);

  const riskColor = (risk) => ({
    high: '#ef4444',
    medium: '#f59e0b',
    low: '#10b981',
  }[risk] || '#10b981');

  const heatPoints = useMemo(() => {
    return gates.map((g, i) => {
      const angle = (i / gates.length) * Math.PI * 2;
      const r = 38;
      return {
        id: g.id,
        name: g.name,
        x: 50 + Math.cos(angle) * r,
        y: 50 + Math.sin(angle) * r * 0.7,
        density: g.density,
        risk: g.risk,
        color: riskColor(g.risk),
      };
    });
  }, [gates]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-slate-900" style={{ height }}>
      {/* Control bar */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-xl bg-white/90 backdrop-blur p-1 shadow-glass">
        <button
          onClick={() => setOverlay('heatmap')}
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${overlay === 'heatmap' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Thermometer size={13} /> Heat
        </button>
        <button
          onClick={() => setOverlay('gates')}
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${overlay === 'gates' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
        >
          <Eye size={13} /> Gates
        </button>
      </div>

      <svg viewBox="0 0 100 70" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Grid background */}
        <defs>
          <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.2" />
          </pattern>
          <radialGradient id="fieldGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.6" />
          </radialGradient>
          <radialGradient id="heatGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="70" fill="url(#grid)" />

        {/* Outer stadium bowl */}
        <ellipse cx="50" cy="35" rx="46" ry="32" fill="#1e293b" stroke="#334155" strokeWidth="0.5" />
        <ellipse cx="50" cy="35" rx="42" ry="28" fill="#0f172a" stroke="#475569" strokeWidth="0.3" />

        {/* Stands sections */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a1 = (i / 16) * Math.PI * 2;
          const a2 = ((i + 1) / 16) * Math.PI * 2;
          const r1 = 36, r2 = 42;
          const x1 = 50 + Math.cos(a1) * r1, y1 = 35 + Math.sin(a1) * r1 * 0.7;
          const x2 = 50 + Math.cos(a2) * r1, y2 = 35 + Math.sin(a2) * r1 * 0.7;
          const x3 = 50 + Math.cos(a2) * r2, y3 = 35 + Math.sin(a2) * r2 * 0.7;
          const x4 = 50 + Math.cos(a1) * r2, y4 = 35 + Math.sin(a1) * r2 * 0.7;
          const sectionRisk = heatPoints[i % heatPoints.length]?.risk || 'low';
          const fill = sectionRisk === 'high' ? 'rgba(239,68,68,0.18)' :
                       sectionRisk === 'medium' ? 'rgba(245,158,11,0.15)' :
                       'rgba(16,185,129,0.1)';
          return <path key={i} d={`M ${x1} ${y1} L ${x2} ${y2} L ${x3} ${y3} L ${x4} ${y4} Z`} fill={fill} stroke="rgba(255,255,255,0.06)" strokeWidth="0.15" />;
        })}

        {/* Field */}
        <ellipse cx="50" cy="35" rx="26" ry="17" fill="url(#fieldGrad)" stroke="#10b981" strokeWidth="0.4" />
        <rect x="38" y="28" width="24" height="14" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.2" />
        <circle cx="50" cy="35" r="3" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.2" />
        <circle cx="50" cy="35" r="0.5" fill="rgba(255,255,255,0.4)" />
        <line x1="50" y1="28" x2="50" y2="42" stroke="rgba(255,255,255,0.15)" strokeWidth="0.15" />

        {/* Heatmap overlay */}
        {showHeatmap && overlay === 'heatmap' && heatPoints.map((p) => (
          <g key={p.id}>
            <circle cx={p.x} cy={p.y} r={p.density / 8} fill={p.color} opacity="0.15" className="heat-dot" />
            <circle cx={p.x} cy={p.y} r={p.density / 14} fill={p.color} opacity="0.35" className="heat-dot" />
          </g>
        ))}

        {/* Path overlay (for navigation) */}
        {path && (
          <motion.path
            d={path.d}
            fill="none"
            stroke={path.color || '#2563eb'}
            strokeWidth="0.8"
            strokeDasharray="2 1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
        )}

        {/* POI highlight */}
        {highlightPOI && (
          <g>
            <motion.circle
              cx={highlightPOI.x} cy={highlightPOI.y} r="3"
              fill="#2563eb" opacity="0.3"
              initial={{ scale: 0 }} animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <circle cx={highlightPOI.x} cy={highlightPOI.y} r="1" fill="#2563eb" />
          </g>
        )}

        {/* Gates */}
        {showGates && heatPoints.map((p) => {
          const isHovered = hovered === p.id;
          const isSelected = selected === p.id;
          return (
            <g
              key={p.id}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => { setSelected(p.id); onGateClick?.(gates.find((g) => g.id === p.id)); }}
              style={{ cursor: 'pointer' }}
            >
              {(isHovered || isSelected) && (
                <circle cx={p.x} cy={p.y} r="3.5" fill={p.color} opacity="0.2" />
              )}
              <circle
                cx={p.x} cy={p.y} r={isHovered ? 1.8 : 1.4}
                fill={p.color}
                stroke="#fff" strokeWidth="0.3"
              />
              {p.risk === 'high' && (
                <circle cx={p.x} cy={p.y} r="2.5" fill="none" stroke="#ef4444" strokeWidth="0.3" opacity="0.6">
                  <animate attributeName="r" values="1.4;3;1.4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
              <text x={p.x} y={p.y - 2.5} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="1.8" fontFamily="Inter">
                {p.name.replace('Gate ', '')}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Hover tooltip */}
      <AnimatePresence>
        {hovered && heatPoints.find((p) => p.id === hovered) && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-3 left-3 rounded-xl bg-white/95 backdrop-blur px-3 py-2 shadow-glass-lg"
          >
            {(() => {
              const p = heatPoints.find((pp) => pp.id === hovered);
              return (
                <div>
                  <p className="text-sm font-bold text-slate-900">{p.name}</p>
                  <p className="text-xs text-slate-500">Density: {p.density}% · Risk: <span style={{ color: p.color }} className="font-semibold capitalize">{p.risk}</span></p>
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute bottom-3 right-3 flex items-center gap-3 rounded-xl bg-white/90 backdrop-blur px-3 py-1.5 shadow-glass">
        <span className="flex items-center gap-1 text-xs text-slate-600"><span className="h-2 w-2 rounded-full bg-secondary-500" /> Low</span>
        <span className="flex items-center gap-1 text-xs text-slate-600"><span className="h-2 w-2 rounded-full bg-warning-500" /> Med</span>
        <span className="flex items-center gap-1 text-xs text-slate-600"><span className="h-2 w-2 rounded-full bg-danger-500" /> High</span>
      </div>
    </div>
  );
}
