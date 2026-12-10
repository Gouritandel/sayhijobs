import { listJobs, createJob } from './_lib/db.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const jobs = await listJobs();
      return res.status(200).json(jobs);
    }
    if (req.method === 'POST') {
      const job = await createJob(req.body);
      return res.status(201).json(job);
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
