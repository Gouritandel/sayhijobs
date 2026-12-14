import { createCollege } from './_lib/db.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'POST') {
      const college = await createCollege(req.body);
      return res.status(201).json(college);
    }
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
