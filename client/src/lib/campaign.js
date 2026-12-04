// Campaign settings live in the browser now — there is no server.
// Edit these values and redeploy to change the promotion.
export const CAMPAIGN = {
  campaignName: 'M.B Optics Customer Rewards',
  startDate: '2026-01-01T00:00:00.000Z',
  endDate: '2027-12-31T23:59:59.000Z',
  rewardMode: 'both',
  reward: {
    min: 1,
    max: 31,
    lowMin: 1,
    lowMax: 15,
    highMin: 16,
    highMax: 31,
    lowSharePercent: 70,
  },
};

export function isCampaignOpen(now = new Date()) {
  const time = now.getTime();
  return time >= new Date(CAMPAIGN.startDate).getTime() && time <= new Date(CAMPAIGN.endDate).getTime();
}

export const rewardRange = { min: CAMPAIGN.reward.min, max: CAMPAIGN.reward.max };
