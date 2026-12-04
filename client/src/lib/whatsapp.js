import { WHATSAPP_NUMBER } from './store.js';
import { currency, dateTime } from './format.js';

export { WHATSAPP_NUMBER };

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function contactUrl() {
  return whatsappUrl(
    'Hi M.B Optics & Eye Care! I have a question about the customer rewards programme.',
  );
}

export function claimMessage(submission) {
  if (!submission) return '';
  const lines = [
    'Hi M.B Optics & Eye Care! I would like to claim my customer reward.',
    '',
    `Name: ${submission.fullName}`,
    `Mobile: ${submission.phone}`,
    `Order ID: ${submission.orderId}`,
    `Platform: ${submission.platform}`,
    `Reward: ${currency(submission.rewardAmount)}`,
    `Claim reference: ${submission.rewardReference}`,
  ];
  if (submission.upiId) lines.push(`UPI ID: ${submission.upiId}`);
  lines.push(
    '',
    `Reward unlocked on: ${dateTime(submission.revealedAt || submission.createdAt)}`,
    '',
    'I am attaching my review screenshot, 3 product photos and the received product photo in this chat.',
    'I confirm this order is mine and I have not claimed this Order ID before.',
  );
  return lines.join('\n');
}
