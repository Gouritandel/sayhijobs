import { Bot, Globe2, GraduationCap, MessageCircle, Rocket, Send, Sparkles, Target } from 'lucide-react';
import { Reveal, SectionTag } from './Reveal';
import { WHATSAPP_URL } from '@/lib/constants';
import { burstFrom } from '@/lib/confetti';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Personalized job recommendations',
    desc: 'Our AI learns what you do and where you want to go, then surfaces roles that actually fit your profile.',
    span: 'md:col-span-2 md:row-span-2',
    big: true,
  },
  {
    icon: Globe2,
    title: 'Location-based opportunities',
    desc: 'Jobs in your city, your area, your commute.',
    span: '',
    big: false,
  },
  {
    icon: GraduationCap,
    title: 'Fresher & experienced jobs',
    desc: 'First job or next move — both welcome.',
    span: '',
    big: false,
  },
  {
    icon: Send,
    title: 'Easy applications',
    desc: 'Apply with a single tap, without leaving the chat.',
    span: '',
    big: false,
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp accessibility',
    desc: 'No new app to install. SayHiJobs lives inside the app you already use every day — lightweight, familiar and instant.',
    span: 'md:col-span-2',
    big: false,
  },
];

export function AboutFeatures() {
  return (
    <>
      {/* About */}
      <section id="about" className="relative py-24 lg:py-32">
        <div className="aurora-a absolute left-0 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionTag>About SayHiJobs</SectionTag>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Job hunting, minus the
              <span className="text-gradient"> runaround</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              SayHiJobs is an AI-powered WhatsApp chatbot built by{' '}
              <span className="font-semibold text-slate-900">Neuro Transformers</span>. Instead of
              endless job portals and dead-end applications, you just say hi — and a smart
              assistant takes it from there.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              It asks a couple of quick questions, understands your experience and city, and
              matches you with openings from verified recruiters in banking, finance, sales and
              more. Everything happens inside one WhatsApp conversation.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: 'AI', l: 'powered matching' },
                { v: '1 chat', l: 'from hello to applied' },
                { v: '0 apps', l: 'to download' },
              ].map((s) => (
                <div key={s.l} className="shine rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="font-display text-2xl font-bold text-mint-600">{s.v}</p>
                  <p className="mt-1 text-xs text-slate-500">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Visual */}
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-[#f4f1ff] to-[#eefbf5] p-8 sm:p-10 shadow-[0_20px_60px_rgba(76,29,149,0.1)]">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-mint-400/15 blur-3xl" />
              <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-electric-500/15 blur-3xl" />
              <div className="relative space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric-500/20">
                    <Bot className="h-6 w-6 text-electric-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      Conversational AI, not a search box
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      The chatbot understands plain language. Tell it what you're looking for the
                      way you'd tell a friend.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-mint-400/20">
                    <Target className="h-6 w-6 text-mint-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      Built for Indian job seekers
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      From freshers in tier-2 cities to experienced professionals in metros — roles
                      matched to where you are.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric-500/20">
                    <Rocket className="h-6 w-6 text-electric-600" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      A product of Neuro Transformers
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      We build practical AI that removes friction from everyday life. SayHiJobs is
                      our mission to get India hired.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features bento */}
      <section id="features" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="text-center">
            <SectionTag>Key features</SectionTag>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Everything you need,
              <span className="text-gradient"> nothing you don't</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08} className={f.span}>
                <div
                  className={`shine group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-violet-300 hover:shadow-[0_16px_50px_rgba(124,58,237,0.12)] sm:p-8 ${
                    f.big ? 'bg-gradient-to-br from-electric-50 via-[#faf8ff] to-mint-50' : ''
                  }`}
                >
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric-500/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative flex h-full flex-col">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 transition-transform duration-300 group-hover:scale-110">
                      <f.icon className="h-5 w-5 text-mint-600" />
                    </div>
                    <h3
                      className={`mt-5 font-display font-semibold text-slate-900 ${
                        f.big ? 'text-2xl sm:text-3xl' : 'text-lg'
                      }`}
                    >
                      {f.title}
                    </h3>
                    <p
                      className={`mt-2 leading-relaxed text-slate-600 ${f.big ? 'max-w-md text-base sm:text-lg' : 'text-sm'}`}
                    >
                      {f.desc}
                    </p>
                    {f.big && (
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => burstFrom(e.currentTarget)}
                        className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-mint-700 transition-colors hover:text-mint-600"
                      >
                        Get your first recommendation
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
