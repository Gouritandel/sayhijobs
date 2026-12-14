import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sayhijobs';
const PORT = process.env.PORT || 4000;

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    city: { type: String, required: true },
    type: { type: String, default: 'Full-time' },
    exp: { type: String, enum: ['Fresher', 'Experienced'], default: 'Experienced' },
    sector: { type: String, default: 'Finance' },
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', jobSchema);

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, default: '' },
    stream: { type: String, default: 'B.Com / BBA' },
  },
  { timestamps: true }
);

const College = mongoose.model('College', collegeSchema);

const placementSchema = new mongoose.Schema(
  {
    college: { type: String, required: true },
    company: { type: String, default: '' },
    role: { type: String, default: '' },
    isFresher: { type: Boolean, default: true },
    package: { type: Number, default: 0 },
    status: { type: String, enum: ['offer', 'hired'], default: 'hired' },
    source: { type: String, default: 'whatsapp-bot' },
    placedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Placement = mongoose.model('Placement', placementSchema);

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.get('/api/jobs', async (_req, res, next) => {
  try {
    const jobs = await Job.find().sort({ createdAt: 1 }).lean();
    res.json(jobs);
  } catch (err) {
    next(err);
  }
});

app.get('/api/jobs/:id', async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).lean();
    if (!job) return res.status(404).json({ error: 'Job not found' });
    res.json(job);
  } catch (err) {
    next(err);
  }
});

app.get('/api/leaderboard', async (_req, res, next) => {
  try {
    const [colleges, stats] = await Promise.all([
      College.find().lean(),
      Placement.aggregate([
        {
          $group: {
            _id: { $toLower: { $trim: { input: '$college' } } },
            hires: { $sum: { $cond: [{ $eq: ['$status', 'hired'] }, 1, 0] } },
            offers: { $sum: 1 },
            fresherHires: {
              $sum: {
                $cond: [{ $and: [{ $eq: ['$status', 'hired'] }, '$isFresher'] }, 1, 0],
              },
            },
            pkgSum: { $sum: { $cond: [{ $gt: ['$package', 0] }, '$package', 0] } },
            pkgCount: { $sum: { $cond: [{ $gt: ['$package', 0] }, 1, 0] } },
          },
        },
        {
          $project: {
            _id: 0,
            college: '$_id',
            hires: 1,
            offers: 1,
            fresherHires: 1,
            avgPackage: {
              $cond: [
                { $gt: ['$pkgCount', 0] },
                { $round: [{ $divide: ['$pkgSum', '$pkgCount'] }, 1] },
                0,
              ],
            },
          },
        },
      ]),
    ]);

    const statMap = new Map(stats.map((s) => [s.college, s]));
    const rows = colleges
      .map((c) => {
        const s = statMap.get(c.name.trim().toLowerCase()) ?? {
          hires: 0,
          offers: 0,
          fresherHires: 0,
          avgPackage: 0,
        };
        return { ...c, hires: s.hires, offers: s.offers, fresherHires: s.fresherHires, avgPackage: s.avgPackage };
      })
      .sort((a, b) => b.hires - a.hires || b.offers - a.offers)
      .map((c, i) => ({ ...c, rank: i + 1 }));

    res.json(rows);
  } catch (err) {
    next(err);
  }
});

app.post('/api/placements', async (req, res, next) => {
  try {
    const placement = await Placement.create(req.body);
    res.status(201).json(placement);
  } catch (err) {
    next(err);
  }
});

app.post('/api/colleges', async (req, res, next) => {
  try {
    const existing = await College.findOne({
      name: new RegExp(`^${req.body.name?.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'),
    });
    if (existing) return res.status(200).json(existing);
    const college = await College.create(req.body);
    res.status(201).json(college);
  } catch (err) {
    next(err);
  }
});

app.post('/api/jobs', async (req, res, next) => {
  try {
    const job = await Job.create(req.body);
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT} (db: sayhijobs)`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
