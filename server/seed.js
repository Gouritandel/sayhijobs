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

const COLLEGES = [
  { name: 'Shri Ram College of Commerce', city: 'Delhi', state: 'Delhi', stream: 'B.Com (Hons)' },
  { name: 'Narsee Monjee Institute', city: 'Mumbai', state: 'Maharashtra', stream: 'BMS' },
  { name: 'Loyola College', city: 'Chennai', state: 'Tamil Nadu', stream: 'B.Com' },
  { name: "St. Xavier's College", city: 'Kolkata', state: 'West Bengal', stream: 'B.Com (Hons)' },
  { name: 'Christ University', city: 'Bengaluru', state: 'Karnataka', stream: 'BBA' },
  { name: 'Symbiosis College of Arts & Commerce', city: 'Pune', state: 'Maharashtra', stream: 'B.Com' },
  { name: 'Presidency College', city: 'Kolkata', state: 'West Bengal', stream: 'B.Com (Hons)' },
  { name: 'Hindu College', city: 'Delhi', state: 'Delhi', stream: 'B.Com' },
  { name: 'Banaras Hindu University', city: 'Varanasi', state: 'Uttar Pradesh', stream: 'B.Com' },
  { name: "St. Mary's College", city: 'Hyderabad', state: 'Telangana', stream: 'BBA' },
  { name: 'Kirori Mal College', city: 'Delhi', state: 'Delhi', stream: 'B.Com (Hons)' },
  { name: 'Nirma University', city: 'Ahmedabad', state: 'Gujarat', stream: 'B.Com' },
  { name: 'Providence College', city: 'Ernakulam', state: 'Kerala', stream: 'B.Com' },
  { name: 'Banasthali Vidyapith', city: 'Tonk', state: 'Rajasthan', stream: 'BBA' },
  { name: 'IILM University', city: 'Gwalior', state: 'Madhya Pradesh', stream: 'BBA' },
];

// Sample placement events — replace with real events posted by the chatbot
// via POST /api/placements. Shape: { college, hires, offers, fresherRatio, pkgMin, pkgMax }
const PLACEMENT_MIX = [
  { college: 'Shri Ram College of Commerce', hires: 60, offers: 24, fresherRatio: 0.65, pkgMin: 3, pkgMax: 6 },
  { college: 'Narsee Monjee Institute', hires: 55, offers: 22, fresherRatio: 0.7, pkgMin: 5, pkgMax: 9 },
  { college: 'Loyola College', hires: 48, offers: 18, fresherRatio: 0.6, pkgMin: 3, pkgMax: 5.5 },
  { college: "St. Xavier's College", hires: 40, offers: 15, fresherRatio: 0.55, pkgMin: 3, pkgMax: 5 },
  { college: 'Christ University', hires: 36, offers: 16, fresherRatio: 0.6, pkgMin: 4, pkgMax: 7 },
  { college: 'Symbiosis College of Arts & Commerce', hires: 32, offers: 12, fresherRatio: 0.55, pkgMin: 4, pkgMax: 6.5 },
  { college: 'Presidency College', hires: 30, offers: 11, fresherRatio: 0.55, pkgMin: 3, pkgMax: 5 },
  { college: 'Hindu College', hires: 26, offers: 10, fresherRatio: 0.6, pkgMin: 3.5, pkgMax: 5.5 },
  { college: 'Banaras Hindu University', hires: 28, offers: 10, fresherRatio: 0.55, pkgMin: 3, pkgMax: 5 },
  { college: "St. Mary's College", hires: 24, offers: 9, fresherRatio: 0.6, pkgMin: 4, pkgMax: 7 },
  { college: 'Kirori Mal College', hires: 22, offers: 8, fresherRatio: 0.6, pkgMin: 3, pkgMax: 5 },
  { college: 'Nirma University', hires: 21, offers: 8, fresherRatio: 0.55, pkgMin: 4, pkgMax: 6.5 },
  { college: 'Providence College', hires: 20, offers: 8, fresherRatio: 0.6, pkgMin: 3, pkgMax: 5 },
  { college: 'Banasthali Vidyapith', hires: 15, offers: 6, fresherRatio: 0.6, pkgMin: 3.5, pkgMax: 6 },
  { college: 'IILM University', hires: 14, offers: 5, fresherRatio: 0.6, pkgMin: 3.5, pkgMax: 6 },
];

const COMPANIES = [
  'HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Mahindra', 'IDFC First',
  'Bajaj Finance', 'Hinduja Finance', 'Paytm', 'PhonePe', 'PolicyBazaar',
  'TCS', 'Infosys', 'Wipro', 'HCLTech', 'Tech Mahindra', 'Cognizant',
];
const ROLES = [
  'Relationship Officer', 'Sales Executive', 'Credit Analyst', 'Banking Associate',
  'Field Sales Officer', 'Insurance Advisor', 'Business Analyst', 'Operations Executive',
];

function buildPlacements() {
  const events = [];
  let id = 0;
  for (const mix of PLACEMENT_MIX) {
    const total = mix.hires + mix.offers;
    for (let i = 0; i < total; i++) {
      const isHired = i < mix.hires;
      const isFresher = (i * 7 + id) % 10 < mix.fresherRatio * 10;
      const pkg = mix.pkgMin + ((i * 13 + id * 3) % 10) / 10 * (mix.pkgMax - mix.pkgMin);
      const daysAgo = (id * 5) % 90;
      events.push({
        college: mix.college,
        company: COMPANIES[(i + id) % COMPANIES.length],
        role: ROLES[(i * 3 + id) % ROLES.length],
        isFresher,
        package: Math.round(pkg * 10) / 10,
        status: isHired ? 'hired' : 'offer',
        source: 'seed',
        placedAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
      });
      id++;
    }
  }
  return events;
}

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

const Job = mongoose.model('Job', jobSchema);
const College = mongoose.model('College', collegeSchema);
const Placement = mongoose.model('Placement', placementSchema);

const placements = buildPlacements();

await mongoose.connect(MONGODB_URI);
await Job.deleteMany({});
await Job.insertMany(JOBS);
await College.deleteMany({});
await College.insertMany(COLLEGES);
await Placement.deleteMany({});
await Placement.insertMany(placements);
console.log(
  `Seeded ${JOBS.length} jobs, ${COLLEGES.length} colleges and ${placements.length} placement events`
);
await mongoose.disconnect();
