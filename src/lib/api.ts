import { COLLEGES, JOBS } from './constants';

export interface Job {
  _id?: string;
  title: string;
  company: string;
  city: string;
  type: string;
  exp: string;
  sector?: string;
}

const API_URL = import.meta.env.VITE_API_URL ?? '';

export async function fetchJobs(): Promise<Job[]> {
  try {
    const res = await fetch(`${API_URL}/api/jobs`);
    if (!res.ok) throw new Error(`API ${res.status}`);
    const jobs = (await res.json()) as Job[];
    return jobs.length ? jobs : JOBS;
  } catch {
    return JOBS;
  }
}

export interface LeaderboardEntry {
  _id?: string;
  name: string;
  city: string;
  state?: string;
  stream?: string;
  hires: number;
  offers: number;
  fresherHires: number;
  avgPackage?: number;
  rank?: number;
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const res = await fetch(`${API_URL}/api/leaderboard`);
    if (!res.ok) throw new Error(`API ${res.status}`);
    const colleges = (await res.json()) as LeaderboardEntry[];
    if (!colleges.length) throw new Error('Empty leaderboard');
    return colleges;
  } catch {
    return COLLEGES.map((c, i) => ({ ...c, rank: i + 1 }));
  }
}
