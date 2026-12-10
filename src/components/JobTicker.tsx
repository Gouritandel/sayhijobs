import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { fetchJobs, type Job } from '@/lib/api';
import { JOBS } from '@/lib/constants';

const EXTRA_ITEMS = [
  'Banking Associates',
  'Sales Executives',
  'Credit Analysts',
  'Insurance Advisors',
  'Field Sales Officers',
  'Freshers Welcome',
  'Hiring Now',
];

export function JobTicker() {
  const [items, setItems] = useState<string[]>(() => [
    ...JOBS.map((j) => `${j.title} · ${j.company} · ${j.city}`),
    ...EXTRA_ITEMS,
  ]);

  useEffect(() => {
    fetchJobs().then((jobs: Job[]) => {
      if (jobs.length) {
        setItems([
          ...jobs.map((j) => `${j.title} · ${j.company} · ${j.city}`),
          ...EXTRA_ITEMS,
        ]);
      }
    });
  }, []);

  const row = [...items, ...items];
  return (
    <div className="marquee relative overflow-hidden border-y border-slate-200/70 bg-white/60 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#f5f3fb] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#f5f3fb] to-transparent" />
      <div className="animate-marquee flex w-max items-center gap-8">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 whitespace-nowrap text-sm font-medium text-slate-500"
          >
            {item}
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          </span>
        ))}
      </div>
    </div>
  );
}
