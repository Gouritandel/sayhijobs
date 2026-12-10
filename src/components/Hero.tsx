import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Zap } from 'lucide-react';
import { PhoneMockup } from './PhoneMockup';
import { WhatsAppButton } from './WhatsAppButton';
import { Reveal } from './Reveal';

function FloatingCard({
  className,
  delay,
  tilt,
  children,
}: {
  className: string;
  delay: number;
  tilt: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
      whileHover={{ rotate: tilt, scale: 1.05, y: -6 }}
      transition={{
        opacity: { delay, duration: 0.6 },
        scale: { delay, duration: 0.6 },
        y: { delay: delay + 0.6, duration: 4, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`absolute z-10 hidden rounded-2xl glass p-4 shadow-xl md:block ${className}`}
    >
      {children}
    </motion.div>
  );
}

function FloatingSparkle({
  className,
  delay,
  duration,
}: {
  className: string;
  delay: number;
  duration: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.4, 1, 0], rotate: [0, 20, -10, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none absolute hidden lg:block ${className}`}
    >
      <Star className="h-5 w-5 fill-violet-400/60 text-violet-300" />
    </motion.div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = sectionRef.current;
    const spot = spotRef.current;
    if (!el || !spot) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    spot.style.background = `radial-gradient(500px circle at ${x}% ${y}%, rgba(167,139,250,0.14), rgba(96,134,250,0.08) 40%, transparent 70%)`;
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28"
    >
      {/* Background */}
      <div className="grid-bg absolute inset-0" />
      <div className="aurora-a absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-violet-600/25 blur-[140px]" />
      <div
        className="aurora-b absolute right-0 top-1/3 h-[460px] w-[460px] rounded-full bg-electric-500/20 blur-[130px]"
        style={{ animationDelay: '-10s' }}
      />
      <div
        className="aurora-a absolute bottom-0 left-0 h-[420px] w-[520px] rounded-full bg-mint-500/15 blur-[120px]"
        style={{ animationDelay: '-15s' }}
      />
      <div
        ref={spotRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
        onMouseEnter={(e) => {
          if (spotRef.current) spotRef.current.style.opacity = '1';
          onMouseMove(e);
        }}
        onMouseLeave={() => {
          if (spotRef.current) spotRef.current.style.opacity = '0';
        }}
      />

      {/* Floating sparkles */}
      <FloatingSparkle className="left-[12%] top-28" delay={1.2} duration={6} />
      <FloatingSparkle className="right-[14%] top-24" delay={2} duration={7} />
      <FloatingSparkle className="left-[30%] top-[62%]" delay={0.8} duration={8} />
      <FloatingSparkle className="right-[30%] top-[70%]" delay={1.6} duration={6.5} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-8 lg:px-8">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/60 bg-violet-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-violet-700">
              <Sparkles className="h-3.5 w-3.5" />
              AI-powered WhatsApp recruitment
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-6xl xl:text-7xl">
              Your Next Job
              <br />
              Starts With a{' '}
              <motion.span
                animate={{ rotate: [0, -4, 4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block"
              >
                <span className="text-gradient">Hi.</span>
              </motion.span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">
              Say hi on WhatsApp and let our AI chatbot find fresher and experienced jobs in your
              city — no apps to download, no portals to fight with. Just a conversation.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start">
              <WhatsAppButton size="lg" />
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-2 rounded-full border border-slate-300 px-8 py-4 text-base font-semibold text-slate-700 transition-colors hover:border-violet-400 hover:bg-violet-50"
              >
                See how it works
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex items-center justify-center gap-6 text-sm text-slate-500 lg:justify-start">
              <span className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-mint-600" /> Replies in seconds
              </span>
              <span className="hidden h-4 w-px bg-slate-300 sm:block" />
              <span className="hidden sm:block">No sign-up needed</span>
              <span className="hidden h-4 w-px bg-slate-300 sm:block" />
              <span className="hidden sm:block">100% free for job seekers</span>
            </div>
          </Reveal>
        </div>

        {/* Phone + floating cards */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <PhoneMockup />
          </motion.div>

          <FloatingCard className="-left-6 top-16 lg:-left-10" delay={0.5} tilt={-3}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-mint-600">
              Match found
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Sales Executive · Paytm</p>
            <p className="text-xs text-slate-500">Mumbai · Full-time</p>
          </FloatingCard>

          <FloatingCard className="-right-4 top-1/3 lg:-right-8" delay={0.75} tilt={3}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-600">
              12 jobs
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Matched to your profile</p>
            <p className="text-xs text-slate-500">in your city</p>
          </FloatingCard>

          <FloatingCard className="-bottom-4 left-2 lg:left-0" delay={1} tilt={-2}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-mint-600">
              Application sent
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Banking Associate · HDFC</p>
            <p className="text-xs text-slate-500">Applied via WhatsApp</p>
          </FloatingCard>
        </div>
      </div>
    </section>
  );
}
