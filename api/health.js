import { dbStatus } from './_lib/db.js';

export default function handler(_req, res) {
  res.status(200).json({ ok: true, db: dbStatus() });
}
