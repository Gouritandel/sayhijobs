import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Crown,
  Flame,
  GraduationCap,
  Medal,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { Reveal, SectionTag } from './Reveal';
import { fetchLeaderboard, type LeaderboardEntry } from '@/lib/api';

type Badge = { label: string; icon: typeof Trophy; cls: string };

const ZONE_MAP: Record<string, string> = {
  Delhi: 'North', Haryana: 'North', Punjab: 'North', 'Himachal Pradesh': 'North',
  'Jammu & Kashmir': 'North', Ladakh: 'North', Uttarakhand: 'North',
  'Uttar Pradesh': 'North', Bihar: 'North', Jharkhand: 'North', Rajasthan: 'North',
  Chandigarh: 'North',
  Maharashtra: 'West', Gujarat: 'West', Goa: 'West',
  'Dadra & Nagar Haveli and Daman & Diu': 'West',
  Karnataka: 'South', 'Tamil Nadu': 'South', Kerala: 'South', Telangana: 'South',
  'Andhra Pradesh': 'South', Puducherry: 'South',
  'West Bengal': 'East', Odisha: 'East', Assam: 'East', Sikkim: 'East',
  Manipur: 'East', Meghalaya: 'East', Mizoram: 'East', Nagaland: 'East', Tripura: 'East',
  'Andaman & Nicobar Islands': 'East',
  'Madhya Pradesh': 'Central', Chhattisgarh: 'Central',
};

const ZONE_ORDER = ['North', 'South', 'East', 'West', 'Central', 'Other'];

const zoneOf = (state?: string) => ZONE_MAP[state ?? ''] ?? 'Other';

const loc = (c: LeaderboardEntry) => [c.city, c.state].filter(Boolean).join(', ');

function computeBadges(list: LeaderboardEntry[]): Map<string, Badge[]> {
  const map = new Map<string, Badge[]>();
  const key = (c: LeaderboardEntry) => c._id ?? c.name;
  const push = (c: LeaderboardEntry, b: Badge) => {
    const k = key(c);
    map.set(k, [...(map.get(k) ?? []), b]);
  };

  list.forEach((c, i) => {
    if (i === 0)
      push(c, { label: 'Top Hiring College', icon: Crown, cls: 'bg-amber-100 text-amber-700 border-amber-200' });
    if (i === 1)
      push(c, { label: 'Rising Star', icon: Medal, cls: 'bg-slate-200 text-slate-600 border-slate-300' });
    if (i === 2)
      push(c, { label: 'Momentum Builder', icon: Award, cls: 'bg-orange-100 text-orange-700 border-orange-200' });
  });

  const topFresher = list.reduce((a, b) => (b.fresherHires > a.fresherHires ? b : a), list[0]);
  const topOfferRate = list.reduce((a, b) => {
    const ra = a.offers ? a.hires / a.offers : 0;
    const rb = b.offers ? b.hires / b.offers : 0;
    return rb > ra ? b : a;
  }, list[0]);

  if (topFresher)
    push(topFresher, {
      label: 'Fresher Favourite',
      icon: GraduationCap,
      cls: 'bg-mint-100 text-mint-700 border-mint-200',
    });
  if (topOfferRate && topOfferRate !== topFresher)
    push(topOfferRate, {
      label: 'Offer Machine',
      icon: BadgeCheck,
      cls: 'bg-electric-100 text-electric-700 border-electric-200',
    });

  return map;
}

const PODIUM_STYLE = [
  { ring: 'border-amber-300', iconBg: 'bg-amber-100', iconText: 'text-amber-500', bar: 'from-amber-300 to-yellow-400' },
  { ring: 'border-slate-300', iconBg: 'bg-slate-200', iconText: 'text-slate-500', bar: 'from-slate-300 to-slate-400' },
  { ring: 'border-orange-300', iconBg: 'bg-orange-100', iconText: 'text-orange-500', bar: 'from-orange-300 to-amber-400' },
];

function Badges({ badges }: { badges: Badge[] }) {
  if (!badges.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {badges.map((b) => (
        <span
          key={b.label}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${b.cls}`}
        >
          <b.icon className="h-3 w-3" />
          {b.label}
        </span>
      ))}
    </div>
  );
}

export function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [zone, setZone] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');

  useEffect(() => {
    fetchLeaderboard().then(setEntries);
  }, []);

  const zones = useMemo(() => {
    const present = new Set(entries.map((c) => zoneOf(c.state)));
    return ZONE_ORDER.filter((z) => z === 'Other' ? present.has('Other') : present.has(z));
  }, [entries]);

  const statesInZone = useMemo(() => {
    const list = entries.filter((c) => zone === 'All' || zoneOf(c.state) === zone);
    return [...new Set(list.map((c) => c.state ?? ''))].filter(Boolean).sort();
  }, [entries, zone]);

  const filtered = useMemo(
    () =>
      entries
        .filter(
          (c) =>
            (zone === 'All' || zoneOf(c.state) === zone) &&
            (stateFilter === 'All' || c.state === stateFilter)
        )
        .map((c, i) => ({ ...c, rank: i + 1 })),
    [entries, zone, stateFilter]
  );

  if (!entries.length) return null;
  if (!filtered.length) {
    return (
      <section id="leaderboard" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
          <SectionTag>College leaderboard</SectionTag>
          <p className="mt-6 text-lg text-slate-600">
            No colleges on the board for this selection yet — check back soon.
          </p>
        </div>
      </section>
    );
  }

  const badges = computeBadges(filtered);
  const key = (c: LeaderboardEntry) => c._id ?? c.name;
  const podium = [filtered[1], filtered[0], filtered[2]].filter(Boolean);
  const rest = filtered.slice(3);
  const topHires = filtered.reduce((a, b) => (b.hires > a.hires ? b : a), filtered[0]);
  const totalHires = filtered.reduce((s, c) => s + c.hires, 0);

  return (
    <section id="leaderboard" className="relative py-24 lg:py-32">
      <div className="aurora-b absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-electric-500/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <SectionTag>College leaderboard</SectionTag>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Colleges climbing the
            <span className="text-gradient"> charts</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Every placement on SayHiJobs counts. Top colleges earn bragging rights — and real
            awards — for the most hires, the freshest talent and the best offer rates.
          </p>
        </Reveal>

        {/* Region / state filters */}
        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-2">
              {['All', ...zones].map((z) => (
                <button
                  key={z}
                  onClick={() => {
                    setZone(z);
                    setStateFilter('All');
                  }}
                  className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                    zone === z
                      ? 'border-electric-500 bg-electric-500 text-white shadow-[0_0_16px_rgba(59,94,246,0.35)]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-slate-900'
                  }`}
                >
                  {z === 'All' ? 'All India' : z}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <label htmlFor="state-filter" className="text-sm font-medium text-slate-500">
                State:
              </label>
              <select
                id="state-filter"
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm outline-none transition-colors focus:border-electric-400"
              >
                <option value="All">All states</option>
                {statesInZone.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <span className="text-xs text-slate-400">
                {filtered.length} {filtered.length === 1 ? 'college' : 'colleges'}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Stats strip */}
        <Reveal delay={0.1}>
          <div className="mt-12 grid grid-cols-3 gap-4">
            {[
              { v: `${totalHires}+`, l: 'student hires tracked' },
              { v: entries[0]?.name.split(' ')[0] ?? '—', l: 'current #1 college' },
              { v: topHires ? loc(topHires) : '—', l: 'hiring hotspot' },
            ].map((s) => (
              <div key={s.l} className="shine rounded-2xl border border-slate-200 bg-white p-4 text-center sm:p-5">
                <p className="font-display text-xl font-bold text-mint-600 sm:text-2xl">{s.v}</p>
                <p className="mt-1 text-xs text-slate-500">{s.l}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Podium */}
        <div className="mt-14 grid gap-4 md:grid-cols-3 md:items-end">
          {podium.map((c, i) => {
            const rank = c.rank ?? i + 1;
            const style = PODIUM_STYLE[rank - 1] ?? PODIUM_STYLE[2];
            const isFirst = rank === 1;
            return (
              <Reveal key={key(c)} delay={0.1 + i * 0.1} className={isFirst ? 'md:-mt-6' : ''}>
                <div
                  className={`relative h-full overflow-hidden rounded-3xl border-2 bg-white p-6 text-center shadow-[0_16px_50px_rgba(76,29,149,0.1)] transition-transform duration-300 hover:-translate-y-1 ${style.ring} ${isFirst ? 'pt-10' : ''}`}
                >
                  {isFirst && (
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 shadow-lg">
                        <Crown className="h-6 w-6 text-white" />
                      </span>
                    </div>
                  )}
                  <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${style.iconBg}`}>
                    {rank === 1 ? (
                      <Trophy className={`h-7 w-7 ${style.iconText}`} />
                    ) : (
                      <Medal className={`h-7 w-7 ${style.iconText}`} />
                    )}
                  </div>
                  <p className="mt-4 font-display text-lg font-bold text-slate-900">#{rank}</p>
                  <h3 className="mt-1 font-display text-base font-semibold leading-snug text-slate-800">
                    {c.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {loc(c)} · {c.stream}
                  </p>
                  <p className="mt-4 font-display text-4xl font-bold text-slate-900">{c.hires}</p>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    student hires
                  </p>
                  <div className="mt-4 flex justify-center">
                    <Badges badges={badges.get(key(c)) ?? []} />
                  </div>
                  <div className={`mx-auto mt-5 h-1.5 w-24 rounded-full bg-gradient-to-r ${style.bar}`} />
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Rest of the table */}
        {rest.length > 0 && (
          <Reveal delay={0.15}>
            <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="hidden grid-cols-[3rem_1fr_5rem_5rem_6rem_6rem] gap-4 border-b border-slate-200 bg-slate-50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500 sm:grid">
                <span>Rank</span>
                <span>College</span>
                <span className="text-right">Hires</span>
                <span className="text-right">Offers</span>
                <span className="text-right">Freshers</span>
                <span className="text-right">Avg pkg</span>
              </div>
              {rest.map((c, i) => {
                const rank = c.rank ?? i + 4;
                return (
                  <div
                    key={key(c)}
                    className="grid grid-cols-1 gap-2 border-b border-slate-100 px-6 py-4 last:border-0 hover:bg-slate-50/70 sm:grid-cols-[3rem_1fr_5rem_5rem_6rem_6rem] sm:items-center sm:gap-4"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 font-display text-sm font-bold text-slate-600">
                      #{rank}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display font-semibold text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-500">
                        {loc(c)} · {c.stream}
                      </p>
                      <div className="mt-2 sm:hidden">
                        <Badges badges={badges.get(key(c)) ?? []} />
                      </div>
                    </div>
                    <span className="text-right font-display text-lg font-bold text-slate-900 sm:text-base">
                      {c.hires}
                    </span>
                    <span className="text-right text-sm text-slate-600 sm:text-sm">{c.offers}</span>
                    <span className="text-right text-sm text-slate-600 sm:text-sm">{c.fresherHires}</span>
                    <span className="text-right text-sm text-slate-600 sm:text-sm">
                      {c.avgPackage ? `₹${c.avgPackage}L` : '—'}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        )}

        {/* Award legend */}
        <Reveal delay={0.2}>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Crown, title: 'Top Hiring College', desc: 'Most students placed through SayHiJobs this season.' },
              { icon: GraduationCap, title: 'Fresher Favourite', desc: 'Highest number of first-time hires from campus.' },
              { icon: BadgeCheck, title: 'Offer Machine', desc: 'Best offer-to-joining conversion on the platform.' },
              { icon: Flame, title: 'Momentum Builder', desc: 'Consistent weekly hiring growth, week after week.' },
            ].map((a) => (
              <div
                key={a.title}
                className="shine group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-violet-300 hover:shadow-[0_12px_40px_rgba(124,58,237,0.1)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric-500/10 transition-transform duration-300 group-hover:scale-110">
                  <a.icon className="h-5 w-5 text-electric-600" />
                </div>
                <h3 className="mt-3 font-display font-semibold text-slate-900">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{a.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
            <Sparkles className="h-4 w-4 text-mint-600" />
            Rankings update as placements roll in — is your college on the board?
          </p>
        </Reveal>
      </div>
    </section>
  );
}
