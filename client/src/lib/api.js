// Sends each claim step to the rewards API, which stores it in MongoDB.
// The site keeps working if the API is not configured or is offline.
const API_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export const apiConfigured = Boolean(API_URL);
export const apiBase = API_URL;

export async function syncRecord(record) {
  if (!API_URL || !record) return null;
  try {
    const response = await fetch(`${API_URL}/api/records`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clientId: record.id,
        fullName: record.fullName,
        phone: record.phone,
        orderId: record.orderId,
        platform: record.platform,
        rewardAmount: record.rewardAmount,
        rewardReference: record.rewardReference,
        wheelSegments: record.wheelSegments,
        wheelIndex: record.wheelIndex,
        mode: record.mode,
        upiId: record.upiId,
        createdAt: record.createdAt,
        revealedAt: record.revealedAt,
        claimSentAt: record.claimSentAt,
      }),
    });
    return await response.json();
  } catch {
    return null;
  }
}
