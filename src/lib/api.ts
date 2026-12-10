import { JOBS } from './constants';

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
