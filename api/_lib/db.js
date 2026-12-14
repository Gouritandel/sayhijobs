import mongoose from 'mongoose';

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sayhijobs';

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

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, default: '' },
    stream: { type: String, default: 'B.Com / BBA' },
  },
  { timestamps: true }
);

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

const globalForMongoose = globalThis;

async function ensureConn() {
  if (!globalForMongoose.mongooseConn) {
    globalForMongoose.mongooseConn = mongoose
      .connect(MONGODB_URI, { bufferCommands: false })
      .then((m) => m.connection.getClient());
  }
  await globalForMongoose.mongooseConn;
}

function model(name, schema) {
  return mongoose.models[name] || mongoose.model(name, schema);
}

export async function listJobs() {
  await ensureConn();
  return model('Job', jobSchema).find().sort({ createdAt: 1 }).lean();
}

export async function getJob(id) {
  await ensureConn();
  return model('Job', jobSchema).findById(id).lean();
}

export async function createJob(data) {
  await ensureConn();
  return model('Job', jobSchema).create(data);
}

export async function listLeaderboard() {
  await ensureConn();
  const College = model('College', collegeSchema);
  const Placement = model('Placement', placementSchema);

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
  return colleges
    .map((c) => {
      const s = statMap.get(c.name.trim().toLowerCase()) ?? {
        hires: 0,
        offers: 0,
        fresherHires: 0,
        avgPackage: 0,
      };
      return {
        ...c,
        hires: s.hires,
        offers: s.offers,
        fresherHires: s.fresherHires,
        avgPackage: s.avgPackage,
      };
    })
    .sort((a, b) => b.hires - a.hires || b.offers - a.offers)
    .map((c, i) => ({ ...c, rank: i + 1 }));
}

export async function createPlacement(data) {
  await ensureConn();
  return model('Placement', placementSchema).create(data);
}

export async function createCollege(data) {
  await ensureConn();
  const College = model('College', collegeSchema);
  const name = String(data?.name ?? '').trim();
  if (!name) throw new Error('College name is required');
  const existing = await College.findOne({
    name: new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'),
  });
  if (existing) return existing;
  return College.create({ ...data, name });
}

export function dbStatus() {
  return mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
}
