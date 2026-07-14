import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Languages, Mic, Volume2, Camera, ArrowLeftRight, Send, Sparkles,
  Check, Globe, MessageSquare, Zap
} from 'lucide-react';
import { GlassCard, SectionTitle, Badge } from '../components/ui.jsx';
import { LANGUAGES } from '../data/mockData.js';

const SAMPLE_TRANSLATIONS = {
  'en-es': { original: 'Where is the nearest restroom?', translated: '¿Dónde está el baño más cercano?' },
  'en-fr': { original: 'I need medical assistance.', translated: 'J\'ai besoin d\'assistance médicale.' },
  'en-de': { original: 'Where is my seat, section 112?', translated: 'Wo ist mein Sitzplatz, Sektor 112?' },
  'en-ar': { original: 'How do I get to Gate D?', translated: 'كيف أصل إلى البوابة د؟' },
  'en-zh': { original: 'Where can I buy tickets?', translated: '我在哪里可以买票？' },
  'en-ja': { original: 'Is there a lost and found?', translated: '忘れ物センターはありますか？' },
  'en-pt': { original: 'What time does the match start?', translated: 'Que horas o jogo começa?' },
  'en-it': { original: 'Where is the food court?', translated: 'Dov\'è l\'area ristoro?' },
};

export default function Translation() {
  const languages = LANGUAGES;
  const [sourceLang, setSourceLang] = useState(languages[0]);
  const [targetLang, setTargetLang] = useState(languages[1]);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [cameraMode, setCameraMode] = useState(false);
  const [conversations, setConversations] = useState([
    { id: 1, from: 'en', to: 'es', original: 'Welcome to MetLife Stadium!', translated: '¡Bienvenido al MetLife Stadium!', time: '2m ago' },
    { id: 2, from: 'es', to: 'en', original: '¿Dónde está mi asiento?', translated: 'Where is my seat?', time: '5m ago' },
    { id: 3, from: 'en', to: 'fr', original: 'The match starts at 8 PM.', translated: 'Le match commence à 20h.', time: '12m ago' },
  ]);

  const translate = () => {
    if (!input.trim()) return;
    const key = `${sourceLang.code}-${targetLang.code}`;
    const sample = SAMPLE_TRANSLATIONS[key] || { translated: `[${targetLang.native}] ${input}` };
    setOutput(sample.translated);
    setConversations((prev) => [
      { id: Date.now(), from: sourceLang.code, to: targetLang.code, original: input, translated: sample.translated, time: 'just now' },
      ...prev,
    ]);
  };

  const swap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInput(output);
    setOutput(input);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Translation AI</h1>
        <p className="text-sm text-slate-500 mt-1">Real-time voice & camera translation in 12 languages</p>
      </div>

      {/* Language selector */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {/* Source */}
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">From</label>
            <div className="mt-1.5 relative">
              <select
                value={sourceLang.code}
                onChange={(e) => setSourceLang(languages.find((l) => l.code === e.target.value))}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition"
              >
                {languages.map((l) => <option key={l.code} value={l.code}>{l.flag} {l.name} ({l.native})</option>)}
              </select>
            </div>
          </div>

          <button onClick={swap} className="mt-6 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-primary-600 hover:bg-primary-200 transition">
            <ArrowLeftRight size={18} />
          </button>

          {/* Target */}
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">To</label>
            <div className="mt-1.5 relative">
              <select
                value={targetLang.code}
                onChange={(e) => setTargetLang(languages.find((l) => l.code === e.target.value))}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-slate-900 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition"
              >
                {languages.map((l) => <option key={l.code} value={l.code}>{l.flag} {l.name} ({l.native})</option>)}
              </select>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Translation interface */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-4">
              <SectionTitle title="Live Translation" subtitle={`${sourceLang.flag} ${sourceLang.name} → ${targetLang.flag} ${targetLang.name}`} />
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setCameraMode(!cameraMode)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${cameraMode ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  <Camera size={13} /> Camera
                </button>
                <Badge color="secondary" pulse>AI Active</Badge>
              </div>
            </div>

            {cameraMode ? (
              <div className="rounded-2xl bg-slate-900 p-12 text-center">
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                  <Camera size={32} className="text-white/60" />
                </motion.div>
                <p className="mt-4 text-sm text-white/70">Point camera at text, signs, or menus</p>
                <p className="mt-1 text-xs text-white/40">AI will detect and translate instantly</p>
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs text-white/80">
                  <Sparkles size={12} /> Detected: "SALIDA · EXIT" → <span className="font-bold">{targetLang.native}</span>
                </div>
              </div>
            ) : (
              <>
                {/* Input */}
                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-400">{sourceLang.flag} {sourceLang.native}</span>
                    <button
                      onClick={() => setListening(!listening)}
                      className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${listening ? 'bg-danger-100 text-danger-600 animate-pulse' : 'text-slate-500 hover:bg-slate-100'}`}
                    >
                      <Mic size={13} /> {listening ? 'Listening...' : 'Voice'}
                    </button>
                  </div>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type or speak..."
                    rows={3}
                    className="w-full resize-none text-base text-slate-900 outline-none bg-transparent placeholder:text-slate-400"
                  />
                </div>

                {/* Output */}
                <div className="mt-3 rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-50 border border-primary-100 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-primary-700">{targetLang.flag} {targetLang.native}</span>
                    <button
                      onClick={() => setSpeaking(!speaking)}
                      className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${speaking ? 'bg-primary-600 text-white' : 'text-primary-600 hover:bg-primary-100'}`}
                    >
                      <Volume2 size={13} /> {speaking ? 'Speaking...' : 'Speak'}
                    </button>
                  </div>
                  <p className="text-base text-slate-900 font-medium min-h-[48px]">
                    {output || <span className="text-slate-400">Translation will appear here...</span>}
                  </p>
                </div>

                <button
                  onClick={translate}
                  className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl bg-primary-600 py-3 text-sm font-bold text-white hover:bg-primary-700 transition"
                >
                  <Send size={16} /> Translate Now
                </button>
              </>
            )}
          </GlassCard>

          {/* Conversation history */}
          <GlassCard className="p-5">
            <SectionTitle title="Conversation History" subtitle="Recent translations" />
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {conversations.map((c) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-slate-100 p-3 hover:bg-slate-50 transition"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <span className="font-semibold uppercase">{c.from}</span>
                    <ArrowLeftRight size={11} />
                    <span className="font-semibold uppercase">{c.to}</span>
                    <span className="ml-auto">{c.time}</span>
                  </div>
                  <p className="text-sm text-slate-600">{c.original}</p>
                  <p className="text-sm font-semibold text-primary-700 mt-1">{c.translated}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right: supported languages + quick phrases */}
        <div className="space-y-6">
          <GlassCard className="p-5">
            <SectionTitle title="Supported Languages" subtitle="12 languages" action={<Globe size={18} className="text-primary-600" />} />
            <div className="grid grid-cols-2 gap-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setTargetLang(l)}
                  className={`flex items-center gap-2 rounded-xl p-2.5 text-left transition ${
                    targetLang.code === l.code ? 'bg-primary-50 ring-2 ring-primary-200' : 'bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xl">{l.flag}</span>
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold truncate ${targetLang.code === l.code ? 'text-primary-700' : 'text-slate-700'}`}>{l.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{l.native}</p>
                  </div>
                </button>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-primary-600" />
              <p className="text-sm font-bold text-slate-900">Quick Phrases</p>
            </div>
            <div className="space-y-1.5">
              {['Where is the restroom?', 'I need medical help', 'Where is my seat?', 'How do I exit?', 'Where is the food court?'].map((p) => (
                <button
                  key={p}
                  onClick={() => setInput(p)}
                  className="flex w-full items-center gap-2 rounded-lg p-2.5 text-left text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition"
                >
                  <MessageSquare size={13} className="text-slate-400" />
                  {p}
                </button>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
