import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SearchBar({ placeholder = 'Search...', onSearch, suggestions = [], className = '' }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);

  const filtered = value
    ? suggestions.filter((s) => s.toLowerCase().includes(value.toLowerCase())).slice(0, 5)
    : [];

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={value}
          onChange={(e) => { setValue(e.target.value); onSearch?.(e.target.value); }}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition"
        />
        {value && (
          <button
            onClick={() => { setValue(''); onSearch?.(''); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
          >
            <X size={15} />
          </button>
        )}
      </div>
      {focused && filtered.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute z-20 mt-1 w-full rounded-xl bg-white shadow-glass-lg border border-slate-100 overflow-hidden"
        >
          {filtered.map((s) => (
            <button
              key={s}
              onMouseDown={() => { setValue(s); onSearch?.(s); setFocused(false); }}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition text-left"
            >
              <Search size={14} className="text-slate-400" />
              {s}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}
