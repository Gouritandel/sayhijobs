import { motion } from 'framer-motion';
import { Building2, MapPin } from 'lucide-react';

type Bubble = { from: 'bot' | 'user'; text: string; time: string };

export function PhoneMockup() {
  const bubbles: Bubble[] = [
    { from: 'user', text: 'Hi! 👋', time: '10:01' },
    { from: 'bot', text: 'Welcome to SayHiJobs! Are you a fresher or experienced?', time: '10:01' },
    { from: 'user', text: 'Experienced, 3 years in sales', time: '10:02' },
    { from: 'bot', text: 'Great! Which city do you prefer?', time: '10:02' },
    { from: 'user', text: 'Mumbai', time: '10:02' },
    { from: 'bot', text: 'Here are 12 matching jobs for you 🎉', time: '10:03' },
  ];

  return (
    <div className="relative mx-auto w-[290px] sm:w-[320px]">
      {/* Glow */}
      <div className="absolute -inset-10 rounded-[60px] bg-gradient-to-tr from-electric-500/30 via-transparent to-mint-400/25 blur-3xl" />
      <div
        className="absolute -inset-5 rounded-[52px] opacity-50 blur-xl animate-spin-slower"
        style={{
          background:
            'conic-gradient(from 0deg, #6086fa, #a78bfa, #34d399, #f472b6, #6086fa)',
        }}
      />

      {/* Phone frame */}
      <div className="relative rounded-[44px] border border-white/15 bg-gradient-to-b from-navy-800 to-navy-950 p-2.5 shadow-2xl">
        <div className="overflow-hidden rounded-[36px] bg-navy-900">
          {/* Notch */}
          <div className="relative flex items-center justify-center bg-mint-600 py-2 pt-3">
            <div className="absolute top-2 h-5 w-24 rounded-full bg-navy-950" />
          </div>
          {/* Chat header */}
          <div className="flex items-center gap-3 bg-mint-600 px-4 pb-3 pt-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 font-display text-xs font-bold text-white">
              SH
            </div>
            <div>
              <p className="text-sm font-semibold text-white">SayHiJobs</p>
              <p className="text-[11px] text-mint-100">online</p>
            </div>
          </div>
          {/* Messages */}
          <div className="flex h-[400px] flex-col gap-2.5 overflow-hidden px-3 py-4 sm:h-[440px]">
            {bubbles.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, margin: '-40px' }}
                transition={{ delay: 0.35 + i * 0.55, duration: 0.45, ease: 'easeOut' }}
                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
                  b.from === 'bot'
                    ? 'self-start rounded-bl-md bg-white text-navy-900'
                    : 'self-end rounded-br-md bg-mint-200 text-navy-900'
                }`}
              >
                {b.text}
                <span className="mt-1 block text-right text-[10px] text-navy-900/40">{b.time}</span>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-40px' }}
              transition={{ delay: 0.35 + bubbles.length * 0.55 + 0.05, duration: 0.45 }}
              className="self-start rounded-2xl rounded-bl-md bg-white px-4 py-3"
            >
              <span className="flex items-center gap-1">
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-navy-900/70" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-navy-900/70" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-navy-900/70" />
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: '-40px' }}
              transition={{ delay: 0.35 + bubbles.length * 0.55 + 0.3, duration: 0.45 }}
              className="mt-1 space-y-2"
            >
              {[
                { t: 'Sales Executive · Paytm', c: 'Mumbai' },
                { t: 'Banking Associate · HDFC', c: 'Mumbai' },
              ].map((j) => (
                <div
                  key={j.t}
                  className="flex items-center gap-2.5 rounded-xl border border-electric-300/40 bg-electric-500/10 px-3 py-2.5"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-500/25">
                    <Building2 className="h-4 w-4 text-electric-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-white">{j.t}</p>
                    <p className="flex items-center gap-1 text-[11px] text-slate-400">
                      <MapPin className="h-3 w-3" /> {j.c} · Full-time
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
