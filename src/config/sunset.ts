/** HPP Mainnet sunset: shared links and dates for the notice layer and the staking page. */
export const SUNSET_ANNOUNCEMENT_URL = 'https://blog.hpp.io/moving-hpp-stack-to-base/';

/** The staking contract is paused at this time; the staking page turns read-only. */
export const STAKING_PAUSE_AT = '2027-01-31T15:00:00Z';

export function isStakingPauseTimeReached(now: number = Date.now()): boolean {
  return now >= Date.parse(STAKING_PAUSE_AT);
}
