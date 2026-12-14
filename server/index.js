// Saves M.B Optics reward claims to MongoDB (database: MBReward, collection: claims).
// The browser never sees the database password: only this server does.
import express from 'express';
import cors from 'cors';
import { timingSafeEqual } from 'node:crypto';
import { MongoClient } from 'mongodb';

const PORT = Number(process.env.PORT) || 4000;
const HOST = process.env.HOST || '0.0.0.0';
const URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGODB_DB || 'MBReward';
const COLLECTION = process.env.MONGODB_COLLECTION || 'claims';
const ADMIN_CODE = process.env.ADMIN_CODE || '';

const DEFAULT_ORIGINS = [
  'https://ngswaviman.github.io',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
  'http://localhost:4173',
];

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

if (!URI) {
  console.error('MONGODB_URI is not set. Add it to the environment before starting.');
  process.exit(1);
}

const mongo = new MongoClient(URI, { serverSelectionTimeoutMS: 12000 });
let claims;

async function connect() {
  await mongo.connect();
  claims = mongo.db(DB_NAME).collection(COLLECTION);
  await claims.createIndexes([
    { key: { clientId: 1 }, unique: true, name: 'clientId_unique' },
    { key: { orderIdLower: 1 }, unique: true, name: 'orderId_unique' },
    { key: { phone: 1 }, name: 'phone_idx' },
    { key: { updatedAt: -1 }, name: 'updatedAt_idx' },
  ]);
  console.log(`connected to MongoDB, storing in ${DB_NAME}.${COLLECTION}`);
}

const app = express();
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const list = allowedOrigins.length ? allowedOrigins : DEFAULT_ORIGINS;
      if (list.includes(origin) || list.includes('*')) return callback(null, true);
      return callback(new Error(`Origin not allowed: ${origin}`));
    },
  }),
);
app.use(express.json({ limit: '32kb' }));

const isText = (value, max = 200) =>
  typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;

function validate(body) {
  if (!body || typeof body !== 'object') return 'Missing body';
  if (!isText(body.clientId, 64)) return 'clientId is required';
  if (!isText(body.fullName, 80)) return 'fullName is required';
  if (!/^\d{10,14}$/.test(String(body.phone || ''))) return 'phone must be 10-14 digits';
  if (!isText(body.orderId, 64)) return 'orderId is required';
  if (!isText(body.platform, 40)) return 'platform is required';
  const amount = Number(body.rewardAmount);
  if (!Number.isInteger(amount) || amount < 1 || amount > 100000) return 'rewardAmount is invalid';
  if (!isText(body.rewardReference, 32)) return 'rewardReference is required';
  return null;
}

app.get('/health', (req, res) => {
  res.json({ ok: true, database: DB_NAME, collection: COLLECTION });
});

// Create or update one claim. Safe to call many times: the same clientId updates its own row.
app.post('/api/records', async (req, res) => {
  const problem = validate(req.body);
  if (problem) return res.status(400).json({ ok: false, error: problem });

  const body = req.body;
  const now = new Date();
  const createdAt = body.createdAt ? new Date(body.createdAt) : now;
  const set = {
    fullName: String(body.fullName).trim(),
    phone: String(body.phone).replace(/\D/g, ''),
    orderId: String(body.orderId).trim(),
    orderIdLower: String(body.orderId).trim().toLowerCase(),
    platform: String(body.platform).trim(),
    rewardAmount: Number(body.rewardAmount),
    rewardReference: String(body.rewardReference).trim(),
    mode: body.mode ?? null,
    upiId: body.upiId ? String(body.upiId).trim().toLowerCase() : '',
    revealedAt: body.revealedAt ? new Date(body.revealedAt) : null,
    claimSentAt: body.claimSentAt ? new Date(body.claimSentAt) : null,
    updatedAt: now,
  };
  // Wheel details only change when the client sends them, so a later step never erases them.
  if (Array.isArray(body.wheelSegments) && body.wheelSegments.length) {
    set.wheelSegments = body.wheelSegments.slice(0, 16);
  }
  if (Number.isInteger(body.wheelIndex)) set.wheelIndex = body.wheelIndex;

  try {
    const result = await claims.updateOne(
      { clientId: String(body.clientId).trim() },
      {
        $set: set,
        $setOnInsert: {
          clientId: String(body.clientId).trim(),
          firstSeenAt: now,
          createdAt: Number.isNaN(createdAt.getTime()) ? now : createdAt,
        },
      },
      { upsert: true },
    );
    return res.json({ ok: true, created: result.upsertedCount === 1 });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        ok: false,
        error: 'This Order ID is already saved. Message us on WhatsApp if you need help.',
      });
    }
    console.error('save failed:', error.message);
    return res.status(500).json({ ok: false, error: 'Could not save the claim' });
  }
});

// Read one claim by Order ID and mobile number.
app.get('/api/records/lookup', async (req, res) => {
  const orderId = String(req.query.orderId || '').trim().toLowerCase();
  const phone = String(req.query.phone || '').replace(/\D/g, '').slice(-10);
  if (!orderId || !phone) {
    return res.status(400).json({ ok: false, error: 'orderId and phone are required' });
  }
  const record = await claims.findOne(
    { orderIdLower: orderId, phone: new RegExp(`${phone}$`) },
    { projection: { _id: 0, phone: 0 } },
  );
  res.json({ ok: true, record: record || null });
});

function adminAllowed(req) {
  if (!ADMIN_CODE) return false;
  const given = Buffer.from(String(req.get('x-admin-code') || ''));
  const expected = Buffer.from(ADMIN_CODE);
  if (given.length !== expected.length) return false;
  return timingSafeEqual(given, expected);
}

// Admin panel: every claim, newest change first. Needs the x-admin-code header.
app.get('/api/admin/claims', async (req, res) => {
  if (!adminAllowed(req)) {
    return res.status(401).json({ ok: false, error: 'Wrong admin code' });
  }

  const q = String(req.query.q || '').trim();
  const limit = Math.min(Math.max(Number(req.query.limit) || 500, 1), 2000);
  const filter = {};
  if (q) {
    const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { fullName: pattern },
      { orderId: pattern },
      { rewardReference: pattern },
      { phone: pattern },
      { platform: pattern },
      { upiId: pattern },
    ];
  }

  try {
    const [docs, summaryRows] = await Promise.all([
      claims.find(filter, { projection: { _id: 0 } }).sort({ updatedAt: -1 }).limit(limit).toArray(),
      claims
        .aggregate([
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              rewardTotal: { $sum: '$rewardAmount' },
              revealed: { $sum: { $cond: [{ $ne: ['$revealedAt', null] }, 1, 0] } },
              claimed: { $sum: { $cond: [{ $ne: ['$claimSentAt', null] }, 1, 0] } },
            },
          },
        ])
        .toArray(),
    ]);

    const summary = summaryRows[0] || { total: 0, rewardTotal: 0, revealed: 0, claimed: 0 };
    res.json({ ok: true, count: docs.length, summary, claims: docs });
  } catch (error) {
    console.error('admin list failed:', error.message);
    res.status(500).json({ ok: false, error: 'Could not load claims' });
  }
});

app.get('/', (req, res) => {
  res.json({ ok: true, service: 'M.B Optics rewards API' });
});

connect()
  .then(() => {
    app.listen(PORT, HOST, () => {
      console.log(`rewards API listening on http://${HOST}:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Could not start:', error.message);
    process.exit(1);
  });
