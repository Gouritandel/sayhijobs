import { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Handshake,
  MapPin,
  MessageCircle,
  Send,
  UserRound,
} from 'lucide-react';
import { Reveal, SectionTag } from './Reveal';
import { WHATSAPP_URL } from '@/lib/constants';
import { burstFrom } from '@/lib/confetti';

const STEPS = [
  {
    id: 0,
    icon: MessageCircle,
    title: 'Say Hi',
    short: 'Say Hi',
    desc: 'Send a simple "Hi" to our WhatsApp number. That is literally all it takes to begin — no app downloads, no forms.',
    chat: [{ from: 'user', text: 'Hi!' }],
  },
  {
    id: 1,
    icon: UserRound,
    title: 'Pick Fresher or Experienced',
    short: 'Pick your level',
    desc: 'Tell the bot whether you are starting out or bringing experience. Your recommendations are tailored from the first reply.',
    chat: [
      { from: 'bot', text: 'Welcome! Are you a fresher or experienced?' },
      { from: 'user', text: 'Fresher' },
    ],
  },
  {
    id: 2,
    icon: MapPin,
    title: 'Choose Your City',
    short: 'Choose city',
    desc: 'Name your city and instantly unlock opportunities near you — from metro hubs to growing local markets.',
    chat: [
      { from: 'bot', text: 'Which city do you prefer?' },
      { from: 'user', text: 'Mumbai' },
    ],
  },
  {
    id: 3,
    icon: Briefcase,
    title: 'Discover Matching Jobs',
    short: 'Discover jobs',
    desc: 'Our AI matches your profile and location with roles in banking, finance, sales and more — delivered right in chat.',
    chat: [
      {
        from: 'bot',
        text: '12 jobs match your profile: Sales Executive at Paytm, Banking Associate at HDFC…',
      },
    ],
  },
  {
    id: 4,
    icon: Send,
    title: 'Apply Instantly',
    short: 'Apply',
    desc: 'Tap to apply within the same conversation. Your details go straight to the employer — done in under a minute.',
    chat: [
      { from: 'user', text: 'Apply to Paytm' },
      { from: 'bot', text: 'Application sent! The employer will reach out soon. 🎉' },
    ],
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <SectionTag>How it works</SectionTag>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            From "Hi" to hired in
            <span className="text-gradient"> five easy steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Tap through the journey below — this is exactly how a conversation with SayHiJobs goes.
          </p>
        </Reveal>

        {/* Step rail */}
        <Reveal delay={0.15}>
          <div className="mt-14 flex flex-wrap justify-center gap-3 sm:gap-4">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(i)}
                  className={`relative flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold transition-all duration-300 sm:px-5 ${
                    isActive
                      ? 'border-electric-400 bg-electric-50 text-slate-900 shadow-[0_0_30px_rgba(59,94,246,0.15)]'
                      : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-electric-300' : ''}`} />
                  <span className="hidden sm:inline">{s.title}</span>
                  <span className="sm:hidden">{s.short}</span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      isActive ? 'bg-electric-500 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {i + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active step panel */}
        <div className="relative mx-auto mt-12 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass grid gap-8 rounded-3xl p-6 sm:p-10 md:grid-cols-2 md:items-center"
            >
              <div>
                <span className="font-display text-6xl font-extrabold text-slate-200">
                  0{step.id + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 leading-relaxed text-slate-600">{step.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => burstFrom(e.currentTarget)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-mint-700 transition-colors hover:text-mint-600"
                >
                  Try it now on WhatsApp <Send className="h-4 w-4" />
                </a>
              </div>

              {/* Mini chat preview */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-mint-100 text-[10px] font-bold text-mint-700">
                    SH
                  </div>
                  <span className="text-xs font-semibold text-slate-700">SayHiJobs</span>
                  <span className="ml-auto text-[10px] text-slate-400">WhatsApp</span>
                </div>
                <div className="flex flex-col gap-3">
                  {step.chat.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: m.from === 'user' ? 16 : -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + i * 0.3, duration: 0.35 }}
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                        m.from === 'bot'
                          ? 'self-start rounded-bl-md bg-white text-navy-900'
                          : 'self-end rounded-br-md bg-mint-200 text-navy-900'
                      }`}
                    >
                      {m.text}
                    </motion.div>
                  ))}
                </div>
                {active === STEPS.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-4 flex items-center gap-2 rounded-xl border border-mint-200 bg-mint-50 px-3 py-2 text-xs font-medium text-mint-700"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Step {STEPS.length} of {STEPS.length} —
                    that's the whole journey
                  </motion.div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Prev / next */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
              className="rounded-full border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
            >
              Previous
            </button>
            <div className="flex gap-2">
              {STEPS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  aria-label={`Go to step ${s.id + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    s.id === active ? 'w-8 bg-electric-500' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setActive((a) => Math.min(STEPS.length - 1, a + 1))}
              disabled={active === STEPS.length - 1}
              className="rounded-full border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
            >
              Next
            </button>
          </div>
        </div>

        <Reveal delay={0.2} className="mt-14">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Handshake, text: 'Hired, not just matched' },
              { icon: Building2, text: 'Employers across banking & finance' },
              { icon: MessageCircle, text: 'Entirely inside WhatsApp' },
            ].map((b) => (
              <div
                key={b.text}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4"
              >
                <b.icon className="h-5 w-5 shrink-0 text-mint-600" />
                <span className="text-sm font-medium text-slate-600">{b.text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
