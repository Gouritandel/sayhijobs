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

const globalForMongoose = globalThis;

async function getDb() {
  if (!globalForMongoose.mongooseConn) {
    globalForMongoose.mongooseConn = mongoose
      .connect(MONGODB_URI, { bufferCommands: false })
      .then((m) => m.connection.getClient());
  }
  await globalForMongoose.mongooseConn;
  return mongoose.models.Job || mongoose.model('Job', jobSchema);
}

export async function listJobs() {
  const Job = await getDb();
  return Job.find().sort({ createdAt: 1 }).lean();
}

export async function getJob(id) {
  const Job = await getDb();
  return Job.findById(id).lean();
}

export async function createJob(data) {
  const Job = await getDb();
  return Job.create(data);
}

export function dbStatus() {
  return mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
}
