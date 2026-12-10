import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Clock, Heart, MessageCircle, Smartphone, Sparkles } from 'lucide-react';
import { Reveal, SectionTag } from './Reveal';

const REASONS = [
  {
    icon: Clock,
    title: 'Convenience',
    desc: 'Job search that happens between errands, on a bus, at lunch. If you can send a WhatsApp message, you can job hunt.',
  },
  {
    icon: MessageCircle,
    title: 'Simplicity',
    desc: 'No dashboards, no filters, no long forms. Three short questions stand between you and a list of matching jobs.',
  },
  {
    icon: Heart,
    title: 'Personalized discovery',
    desc: 'Every recommendation reflects your experience, your city and your goals — not a generic listing dump.',
  },
];

const FAQS = [
  {
    q: 'Is SayHiJobs free to use?',
    a: 'Yes. SayHiJobs is completely free for job seekers. You only need WhatsApp and a couple of minutes — we never charge candidates for finding or applying to jobs.',
  },
  {
    q: 'Do I need to download an app or create an account?',
    a: 'No. Everything happens inside WhatsApp. Just say hi to our number and the chatbot guides you from there — no downloads, no sign-ups, no passwords.',
  },
  {
    q: 'What kinds of jobs can I find?',
    a: 'Roles across banking, finance, sales and other full-time career tracks, for both freshers and experienced professionals. New openings are added regularly.',
  },
  {
    q: 'Can freshers with no experience use it?',
    a: 'Absolutely. Just choose "Fresher" when the bot asks, and it will match you with entry-level roles that hiring managers open for candidates starting their careers.',
  },
  {
    q: 'Which cities does SayHiJobs cover?',
    a: 'SayHiJobs covers major metros and many growing cities across India. Tell the bot your preferred city and it will show what is available there.',
  },
  {
    q: 'How do I apply to a job I like?',
    a: 'When the bot shows you matching jobs, simply reply with the one you want. Your application is submitted within the same conversation and the employer takes it from there.',
  },
  {
    q: 'Is my personal information safe?',
    a: 'Your details are only used to match you with jobs and to apply on your behalf. We treat your data seriously and never share it beyond the applications you choose to submit.',
  },
];

function FaqItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
        isOpen ? 'border-electric-300 bg-electric-50' : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-display text-base font-semibold text-slate-900 sm:text-lg">{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
            isOpen ? 'bg-electric-500 text-white' : 'bg-slate-100 text-slate-500'
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-6 pb-6 leading-relaxed text-slate-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function WhyFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      {/* Why SayHiJobs */}
      <section className="relative py-24 lg:py-32">
        <div className="aurora-a absolute left-1/2 top-0 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-electric-600/15 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="text-center">
            <SectionTag>Why SayHiJobs</SectionTag>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Built for how India
              <span className="text-gradient"> actually chats</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.1}>
                <div className="shine group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-[#fbfaff] p-8 transition-all duration-300 hover:border-mint-300 hover:shadow-[0_16px_50px_rgba(43,162,121,0.12)]">
                  <div className="absolute -bottom-12 -right-12 h-36 w-36 rounded-full bg-mint-300/20 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <r.icon className="h-8 w-8 text-mint-600 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">{r.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Reveal className="text-center">
            <SectionTag>FAQs</SectionTag>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Questions?
              <span className="text-gradient"> Asked and answered</span>
            </h2>
          </Reveal>

          <div className="mt-12 space-y-4">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <FaqItem
                  q={f.q}
                  a={f.a}
                  isOpen={open === i}
                  onToggle={() => setOpen(open === i ? null : i)}
                />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
              <Smartphone className="h-4 w-4 text-mint-600" />
              Still curious? Just say hi and ask the bot yourself.
              <Sparkles className="h-4 w-4 text-electric-500" />
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
