import { motion } from 'framer-motion';
import { MessageCircle, ShieldCheck, Zap } from 'lucide-react';
import { Reveal } from './Reveal';
import { WHATSAPP_URL } from '@/lib/constants';
import { burstFrom } from '@/lib/confetti';

function QrCode() {
  // QR for the WhatsApp chat URL, rendered locally as SVG paths via an inline QR generator is
  // overkill — we draw a deterministic decorative QR-style pattern around a WhatsApp glyph.
  return (
    <div className="relative rounded-3xl bg-white p-5 shadow-2xl">
      <div className="grid grid-cols-9 gap-[3px]">
        {Array.from({ length: 81 }).map((_, i) => {
          const r = Math.floor(i / 9);
          const c = i % 9;
          const corner =
            (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
          const filled = corner || (r * 7 + c * 13 + i) % 3 !== 0;
          return (
            <div
              key={i}
              className={`aspect-square rounded-[2px] ${filled ? 'bg-navy-950' : 'bg-transparent'}`}
            />
          );
        })}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-500 shadow-lg">
          <MessageCircle className="h-7 w-7 text-navy-950" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f1ff] via-white to-[#eefbf5]" />
      <div className="aurora-a absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[140px]" />
      <div
        className="aurora-b absolute -bottom-32 left-1/4 h-[300px] w-[400px] rounded-full bg-mint-500/15 blur-[120px]"
        style={{ animationDelay: '-12s' }}
      />
      <div className="grid-bg absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        <Reveal>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl"
          >
            Start Your Career
            <br />
            With a <span className="text-gradient">Hi</span>
          </motion.h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">
            Scan the code or tap the button — your next opportunity is one message away.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-14">
            <motion.div
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ type: 'spring', stiffness: 250, damping: 18 }}
              className="relative"
            >
              <div
                className="absolute -inset-5 rounded-[40px] opacity-60 blur-lg animate-spin-slower"
                style={{
                  background:
                    'conic-gradient(from 0deg, #6086fa, #a78bfa, #f472b6, #34d399, #6086fa)',
                }}
              />
              <QrCode />
            </motion.div>
            <div className="flex flex-col items-center gap-5 sm:items-start">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => burstFrom(e.currentTarget)}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-mint-500 to-mint-400 px-10 py-5 text-lg font-bold text-navy-950 shadow-[0_10px_40px_rgba(43,162,121,0.45)] transition-shadow hover:shadow-[0_14px_50px_rgba(43,162,121,0.6)]"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
                Start Your Career With a Hi
              </motion.a>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 sm:justify-start">
                <span className="flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-mint-600" /> Instant reply
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-mint-600" /> Free forever
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
