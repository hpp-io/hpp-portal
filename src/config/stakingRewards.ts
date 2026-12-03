const isSepoliaChain = () => (process.env.NEXT_PUBLIC_CHAIN || "mainnet").toLowerCase() === "sepolia";

/** Tokens a staking season can pay out. Each token is claimed through its own reward contract. */
export type StakingRewardToken = "HPP" | "CHIP";

/** Display order on the Claim tab. */
export const STAKING_REWARD_TOKENS: StakingRewardToken[] = ["HPP", "CHIP"];

/** Token decimals — never sum or format amounts of different tokens together. */
export const STAKING_REWARD_TOKEN_DECIMALS: Record<StakingRewardToken, number> = {
  HPP: 18,
  CHIP: 6,
};

export type StakingRewardContract = { address: `0x${string}`; season: number; token: StakingRewardToken };

/**
 * Every staking reward ("claim") contract ever deployed, by network.
 * Contract addresses are public — tracked in source (not env vars) so a new season is a
 * reviewable code change, not an out-of-band deploy-env edit.
 *
 * Every entry stays independently claimable (summed per token in the UI). Season and token are
 * explicit because a season can have more than one contract (Season 3 onward pays HPP and CHIP).
 * Opening a new reward is appending one entry below.
 */
const STAKING_REWARD_CONTRACTS: Record<"sepolia" | "mainnet", StakingRewardContract[]> = {
  sepolia: [
    { address: "0x3b57a025fC3AB48a4A4d485De77629f23e0dc26f", season: 1, token: "HPP" },
    { address: "0x224AC8448CFEa96eB3a0996B7b8444CBc4BE119C", season: 2, token: "HPP" },
  ],
  mainnet: [
    { address: "0xa861CBe398C5b8235EFF0c749DcA630F555b25eF", season: 1, token: "HPP" },
    { address: "0x29cb09a804F9Ac6C82519b032b174f5309702a29", season: 2, token: "HPP" },
    { address: "0x7B62cECB0375fEeb495267c3015729B6A3Fc7fea", season: 3, token: "HPP" },
    { address: "0x2cd167D23cdf603C86440Ce3607AC7f09Db7B991", season: 3, token: "CHIP" },
  ],
};

export function getStakingRewardContracts(): StakingRewardContract[] {
  return isSepoliaChain() ? STAKING_REWARD_CONTRACTS.sepolia : STAKING_REWARD_CONTRACTS.mainnet;
}
