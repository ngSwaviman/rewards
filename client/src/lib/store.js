// All reward data lives in this browser's localStorage and leaves the device
// only when the customer sends the prefilled WhatsApp message.
import { CAMPAIGN } from './campaign.js';
import { syncRecord } from './api.js';

const KEY = 'mb_rewards_v1';

export const WHATSAPP_NUMBER = '918338812219';

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage full or blocked — the WhatsApp message is still the record of truth */
  }
}

function randomInt(min, max) {
  const span = max - min + 1;
  const buffer = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / span) * span;
  let value = 0;
  do {
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(buffer);
    else buffer[0] = Math.floor(Math.random() * 0x100000000);
    value = buffer[0];
  } while (value >= limit);
  return min + (value % span);
}

function newId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID().replace(/-/g, '').slice(0, 24);
  return `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

function reference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) code += alphabet[randomInt(0, alphabet.length - 1)];
  return `MB-${code}`;
}

export function allocateReward() {
  const { lowMin, lowMax, highMin, highMax, lowSharePercent } = CAMPAIGN.reward;
  const high = randomInt(1, 100) > lowSharePercent;
  return high ? randomInt(highMin, highMax) : randomInt(lowMin, lowMax);
}

export function buildWheel(amount) {
  const { min, max } = CAMPAIGN.reward;
  const segments = [];
  for (let i = 0; i < 8; i += 1) segments.push(randomInt(min, max));
  const index = randomInt(0, 7);
  segments[index] = amount;
  return { wheelSegments: segments, wheelIndex: index };
}

export function normalizeOrderId(orderId) {
  return String(orderId || '').trim();
}

export function listSubmissions() {
  return read().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function findSubmission(id) {
  return read().find((item) => item.id === id) || null;
}

export function findByOrder(orderId) {
  const target = normalizeOrderId(orderId).toLowerCase();
  if (!target) return null;
  return read().find((item) => item.orderId.toLowerCase() === target) || null;
}

export function lookupSubmission(orderId, phone) {
  const target = normalizeOrderId(orderId).toLowerCase();
  const digits = String(phone || '').replace(/\D/g, '').slice(-10);
  return (
    read().find(
      (item) =>
        item.orderId.toLowerCase() === target &&
        String(item.phone).replace(/\D/g, '').slice(-10) === digits,
    ) || null
  );
}

export function createSubmission({ fullName, phone, orderId, platform }) {
  const cleanOrderId = normalizeOrderId(orderId);
  if (findByOrder(cleanOrderId)) {
    throw new Error(
      'This Order ID has already unlocked a reward on this device. Open it from “Find my reward” or message us on WhatsApp.',
    );
  }

  const amount = allocateReward();
  const record = {
    id: newId(),
    fullName: String(fullName).trim(),
    phone: String(phone).replace(/\D/g, ''),
    orderId: cleanOrderId,
    platform,
    rewardAmount: amount,
    rewardReference: reference(),
    ...buildWheel(amount),
    createdAt: new Date().toISOString(),
    revealedAt: null,
    mode: null,
    upiId: '',
    claimSentAt: null,
  };

  write([record, ...read()]);
  syncRecord(record);
  return record;
}

export function updateSubmission(id, patch) {
  const items = read();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...patch };
  write(items);
  syncRecord(items[index]);
  return items[index];
}

export function markRevealed(id, mode) {
  const existing = findSubmission(id);
  if (!existing) return null;
  if (existing.revealedAt) return existing;
  return updateSubmission(id, { revealedAt: new Date().toISOString(), mode });
}

export function setUpiId(id, upiId) {
  const value = String(upiId || '').trim().toLowerCase();
  if (value && !/^[a-z0-9._-]{2,256}@[a-z]{2,64}$/.test(value)) {
    throw new Error('Enter a valid UPI ID, for example yourname@okhdfcbank.');
  }
  return updateSubmission(id, { upiId: value });
}

export function markClaimSent(id) {
  const existing = findSubmission(id);
  if (!existing || existing.claimSentAt) return existing;
  return updateSubmission(id, { claimSentAt: new Date().toISOString() });
}

export function saveDemoBadge() {
  return read().length;
}
