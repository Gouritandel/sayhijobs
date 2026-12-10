import { motion } from 'framer-motion';
import { ArrowUpRight, Building2, Landmark, MapPin, ShieldCheck, Wallet } from 'lucide-react';
import { Reveal, SectionTag } from './Reveal';
import { WHATSAPP_URL } from '@/lib/constants';
import { burstFrom } from '@/lib/confetti';

const CATEGORIES = [
  {
    icon: Landmark,
    title: 'Banking',
    desc: 'Banking associates, relationship officers, clerks and branch roles with leading private banks.',
    count: '100s of roles',
  },
  {
    icon: Wallet,
    title: 'Finance',
    desc: 'Credit analysts, loan officers, insurance advisors and back-office finance positions.',
    count: '100s of roles',
  },
  {
    icon: Building2,
    title: 'Sales',
    desc: 'Field sales, inside sales, business development and client-facing roles across industries.',
    count: '100s of roles',
  },
  {
    icon: ShieldCheck,
    title: 'Full-time Careers',
    desc: 'Verified full-time positions with structured onboarding — fresher and experienced tracks.',
    count: '100s of roles',
  },
];

const COMPANIES = [
  { name: 'HDFC Bank', initials: 'HB', color: 'from-sky-500 to-electric-600', sector: 'Banking' },
  { name: 'Paytm', initials: 'PT', color: 'from-electric-400 to-sky-500', sector: 'Fintech' },
  { name: 'Bajaj Finance', initials: 'BF', color: 'from-mint-400 to-mint-600', sector: 'Finance' },
  { name: 'Hinduja Finance', initials: 'HF', color: 'from-mint-300 to-electric-500', sector: 'Finance' },
];

export function JobsCompanies() {
  return (
    <>
      {/* Job opportunities */}
      <section id="jobs" className="relative py-24 lg:py-32">
        <div className="aurora-b absolute right-0 top-0 h-[400px] w-[500px] rounded-full bg-mint-500/15 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="text-center">
            <SectionTag>Job opportunities</SectionTag>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Careers that are
              <span className="text-gradient"> hiring right now</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              SayHiJobs focuses on high-demand sectors where freshers and experienced professionals
              get hired fast.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <motion.a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => burstFrom(e.currentTarget)}
                  whileHover={{ y: -6 }}
                  className="shine group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-mint-300 hover:shadow-[0_16px_50px_rgba(43,162,121,0.12)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 transition-transform duration-300 group-hover:scale-110">
                    <c.icon className="h-5 w-5 text-electric-600" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-slate-900">{c.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.desc}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-mint-700">
                      {c.count}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint-600" />
                  </div>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company showcase */}
      <section className="relative py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="text-center">
            <SectionTag>Companies you'll recognize</SectionTag>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Roles with India's
              <span className="text-gradient"> top employers</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Opportunities surfaced through our chatbot can include roles from well-known brands,
              subject to verified recruitment relationships.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANIES.map((co, i) => (
              <Reveal key={co.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="shine group relative cursor-default overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-[0_8px_30px_rgba(76,29,149,0.06)]"
                >
                  <div
                    className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${co.color} font-display text-lg font-bold text-navy-950 shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    {co.initials}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900">{co.name}</h3>
                  <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3 w-3" /> {co.sector} · Pan-India
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-slate-500">
              Brand names are shown for illustration of the types of employers in our network.
              Availability of specific companies' roles depends on active, verified recruitment
              partnerships and is not guaranteed.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
