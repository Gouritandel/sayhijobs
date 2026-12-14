import { createPlacement } from './_lib/db.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'POST') {
      if (!req.body?.college || typeof req.body.college !== 'string') {
        return res.status(400).json({ error: 'college is required' });
      }
      const placement = await createPlacement(req.body);
      return res.status(201).json(placement);
    }
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
