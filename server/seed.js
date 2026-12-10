import 'dotenv/config';
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sayhijobs';

const JOBS = [
  { title: 'Relationship Officer', company: 'HDFC Bank', city: 'Mumbai', type: 'Full-time', exp: 'Experienced', sector: 'Banking' },
  { title: 'Sales Executive', company: 'Paytm', city: 'Delhi NCR', type: 'Full-time', exp: 'Experienced', sector: 'Fintech' },
  { title: 'Credit Analyst', company: 'Bajaj Finance', city: 'Pune', type: 'Full-time', exp: 'Experienced', sector: 'Finance' },
  { title: 'Field Sales Officer', company: 'Hinduja Finance', city: 'Bengaluru', type: 'Full-time', exp: 'Fresher', sector: 'Finance' },
  { title: 'Banking Associate', company: 'HDFC Bank', city: 'Jaipur', type: 'Full-time', exp: 'Fresher', sector: 'Banking' },
  { title: 'Insurance Advisor', company: 'Paytm', city: 'Ahmedabad', type: 'Full-time', exp: 'Experienced', sector: 'Insurance' },
];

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

await mongoose.connect(MONGODB_URI);
await Job.deleteMany({});
await Job.insertMany(JOBS);
console.log(`Seeded ${JOBS.length} jobs into sayhijobs.jobs`);
await mongoose.disconnect();
