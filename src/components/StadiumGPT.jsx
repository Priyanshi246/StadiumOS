import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Mic, Volume2, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

const SUGGESTED_PROMPTS = [
  'Where is Seat A23?',
  'Show crowd density',
  'Generate incident report',
  'Find nearest medical room',
  'Recommend least crowded entrance',
  'How many volunteers are available?',
];

const AI_RESPONSES = {
  'seat': 'Seat A23 is located in **Section 112, North Stand**. From your current position, head west through the main concourse — it\'s approximately a 4-minute walk. The least crowded path goes via Gate D corridor. Want me to display the route on the map?',
  'crowd': 'Current overall crowd density is **78%**. High-density zones detected at Gate B (94%), Gate A (89%), and Section 214. I recommend opening Gate D to redistribute flow — this could reduce Gate B queue time from 24 to 8 minutes. View the Crowd Intelligence page for the full heatmap.',
  'incident': 'I\'ve compiled the incident report. There are **7 active incidents**: 2 medical, 3 security, 1 lost child, 1 crowd surge. Average response time is 3.2 minutes. Medical Team 3 is currently responding to a heat exhaustion case in South Stand. Full timeline available in the Emergency Center.',
  'medical': 'The nearest medical room is **Medical Room 1**, located near Section 110 in the West Stand — approximately 120m from your position. Medical Team 2 is available with a 90-second ETA. Emergency exit Route Alpha is the fastest path there.',
  'entrance': 'Based on real-time density analysis, **Gate D** is your best option — only 42% density with a 3-minute queue. Avoid Gate B (94% density, 24-min queue) and Gate A (89% density). I can also recommend **Gate K** as an alternative with wheelchair-accessible routing.',
  'volunteer': 'Currently **94 of 150 volunteers are available** (63%). 28 are deployed on active tasks, 18 on break, and 10 assigned to emergency response. The South Stand zone needs 6 more volunteers — shall I generate a deployment recommendation?',
  'default': 'I\'m StadiumGPT, your AI operations assistant. I can help with crowd intelligence, navigation, emergency response, volunteer deployment, and real-time analytics. Try asking about crowd density, finding a seat, or generating an incident report.',
};

function getResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('seat') || q.includes('a23')) return AI_RESPONSES.seat;
  if (q.includes('crowd') || q.includes('density')) return AI_RESPONSES.crowd;
  if (q.includes('incident') || q.includes('report')) return AI_RESPONSES.incident;
  if (q.includes('medical') || q.includes('emergency') || q.includes('help')) return AI_RESPONSES.medical;
  if (q.includes('entrance') || q.includes('gate') || q.includes('crowded')) return AI_RESPONSES.entrance;
  if (q.includes('volunteer')) return AI_RESPONSES.volunteer;
  return AI_RESPONSES.default;
}

export default function StadiumGPT() {
  const { gptOpen, setGptOpen } = useApp();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm **StadiumGPT**, your AI operations copilot. Ask me anything about crowd density, navigation, emergencies, or stadium operations." }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing]);

  const send = (text) => {
    const query = text || input;
    if (!query.trim()) return;
    setMessages((m) => [...m, { role: 'user', content: query }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { role: 'assistant', content: getResponse(query) }]);
    }, 900 + Math.random() * 600);
  };

  const toggleVoice = () => setListening((l) => !l);

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!gptOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setGptOpen(true)}
            className="fixed bottom-6 right-6 z-[90] flex items-center gap-2 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 px-4 py-3.5 text-white shadow-glow transition"
          >
            <div className="relative">
              <Sparkles size={22} />
              <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-secondary-400 ring-2 ring-primary-600" />
            </div>
            <span className="font-semibold text-sm">StadiumGPT</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {gptOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-[95] flex h-[600px] max-h-[80vh] w-[400px] max-w-[calc(100vw-3rem)] flex-col rounded-2xl bg-white shadow-glass-lg overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-primary-600 to-primary-700 p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                  <Sparkles size={20} />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-secondary-400 ring-2 ring-primary-700" />
                </div>
                <div>
                  <p className="font-bold leading-tight">StadiumGPT</p>
                  <p className="text-xs text-primary-100 leading-tight flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary-300 animate-blink" /> AI Online
                  </p>
                </div>
              </div>
              <button onClick={() => setGptOpen(false)} className="rounded-lg p-1.5 hover:bg-white/20 transition">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                    msg.role === 'user'
                      ? 'bg-primary-600 text-white rounded-br-md'
                      : 'bg-white text-slate-700 shadow-sm rounded-bl-md border border-slate-100'
                  }`}>
                    <p className="leading-relaxed whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm border border-slate-100">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                          className="h-1.5 w-1.5 rounded-full bg-slate-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested prompts */}
            {messages.length <= 1 && (
              <div className="border-t border-slate-100 bg-white px-4 py-2.5">
                <p className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1"><MessageSquare size={11} /> Suggested</p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_PROMPTS.map((p) => (
                    <button
                      key={p}
                      onClick={() => send(p)}
                      className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t border-slate-100 bg-white p-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleVoice}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                    listening ? 'bg-danger-100 text-danger-600 animate-pulse' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  <Mic size={17} />
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()}
                  placeholder={listening ? 'Listening...' : 'Ask StadiumGPT...'}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-primary-400 focus:bg-white transition"
                />
                <button
                  onClick={() => send()}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white hover:bg-primary-700 transition"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
