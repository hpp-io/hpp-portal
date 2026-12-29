import React from "react";
import {
  BitGO,
  ARB,
  Eigen,
  Orbiter,
  Aergo,
  Aqt,
  Booost,
  W3DB,
  ArenAI,
  Noosphere,
  Conduit,
  Goldsky,
  Thirdweb,
  TwitterIcon,
  BlogIcon,
  TelegramIcon,
  MobileTwitterIcon,
  MobileMediumIcon,
  MobileTelegramIcon,
  Blocko,
} from "@/assets/icons";

// Home Page Data
export const homeData = {
  quickActions: [
    {
      title: "Pre-Registration",
      description: "Pre-register now to secure up to 20% APR!",
      openDescription: "Stake your HPP to earn HPP and CHIP rewards. Your Hold & Earn period carries over from earlier seasons.",
      href: "/staking/pre-registration",
      openHref: "/staking",
    },
    {
      title: "Migration",
      description: "Swap your legacy AERGO tokens to HPP and join the new AI-native ecosystem.",
      href: "/migration",
    },
    {
      title: "Bridge",
      description: "Move assets seamlessly between Ethereum and HPP Mainnet.",
      href: "/bridge",
    },
    {
      title: "Start Building",
      description: "Access tools and SDKs to launch AI-powered contracts and agents on HPP.",
      href: "https://docs.hpp.io",
    },
  ],
  ecosystemProjects: [
    {
      name: "Aergo",
      description: "Legacy hybrid infrastructure at the core of HPP, now transitioning into an AI-native foundation.",
      link: "https://www.aergo.io",
      icon: Aergo,
    },
    {
      name: "AQT(Alpha Quark)",
      description: "RWA and NFT valuation layer enabling AI-driven asset discovery, pricing, and strategy execution.",
      link: "https://lending.alphaquark.io",
      icon: Aqt,
    },
    {
      name: "BOOOST",
      description:
        "Personhood verification and Sybil resistance powered by AI-based deepfake detection and biometrics.",
      link: "https://www.booost.live",
      icon: Booost,
    },
    {
      name: "W3DB(VaaSBlock)",
      description:
        "Model and data verification layer with staking-based validation for AI training, inference, and trust.",
      link: "https://www.vaasblock.com",
      icon: W3DB,
    },
    {
      name: "ArenAI",
      description:
        "A crypto asset management portal that combines AI agents, CEX/DEX integration, and natural language strategy execution across DeFi.",
      icon: ArenAI,
    },
    {
      name: "Noösphere",
      description:
        "A verifiable intelligence layer that enables smart contracts to delegate AI tasks — from inference to simulation — with secure off-chain computation and result verification.",
      icon: Noosphere,
    },
  ],
};

// Ecosystem Page Data
export const ecosystemData = {
  featuredPartners: [
    {
      name: "Aergo",
      description: "Legacy hybrid infrastructure at the core of HPP, now transitioning into an AI-native foundation.",
      link: "https://www.aergo.io",
      icon: Aergo,
    },
    {
      name: "AQT(Alpha Quark)",
      description: "RWA and NFT valuation layer enabling AI-driven asset discovery, pricing, and strategy execution.",
      link: "https://lending.alphaquark.io",
      icon: Aqt,
    },
    {
      name: "BOOOST",
      description:
        "Personhood verification and Sybil resistance powered by AI-based deepfake detection and biometrics.",
      link: "https://www.booost.live",
      icon: Booost,
    },
    {
      name: "W3DB(VaaSBlock)",
      description:
        "Model and data verification layer with staking-based validation for AI training, inference, and trust.",
      link: "https://www.vaasblock.com",
      icon: W3DB,
    },
    {
      name: "ArenAI",
      description:
        "A crypto asset management portal that combines AI agents, CEX/DEX integration, and natural language strategy execution across DeFi.",
      icon: ArenAI,
    },
    {
      name: "Noösphere",
      description:
        "A verifiable intelligence layer that enables smart contracts to delegate AI tasks — from inference to simulation — with secure off-chain computation and result verification.",
      icon: Noosphere,
    },
    {
      name: "BitGo",
      description:
        "Institutional-grade custody provider securing HPP treasury and reserves with multi-sig control, insured protection, and regulatory compliance.",
      link: "https://www.bitgo.com",
      icon: BitGO,
    },
    {
      name: "Arbitrum",
      description:
        "A high-performance Layer 2 rollup that powers HPP's scalable and low-cost infrastructure, built for verifiable AI and smart contract execution.",
      link: "https://arbitrum.io",
      icon: ARB,
    },
    {
      name: "EigenDA",
      description:
        "A decentralized data availability layer integrated via EigenLayer, providing HPP with scalable, secure, and cost-efficient data storage for AI.",
      link: "https://www.eigenda.xyz",
      icon: Eigen,
    },
    {
      name: "Orbiter Finance",
      description: "Cross-chain bridge for HPP enabling low-fee, fast asset transfers to major blockchains.",
      link: "https://orbiter.finance/trade/Arbitrum/Arbitrum?to=0x0000000000000000000000000000000000000000",
      icon: Orbiter,
    },
    {
      name: "Conduit",
      description: "Conduit is a Rollups-as-a-Service platform for scalable, secure custom chains.",
      link: "https://www.conduit.xyz",
      icon: Conduit,
    },
    {
      name: "Goldsky",
      description: "Goldsky delivers real-time blockchain data with ultra-low latency access for developers.",
      link: "https://goldsky.com",
      icon: Goldsky,
    },
    {
      name: "Thirdweb",
      description: "Thirdweb is an all-in-one Web3 platform for building, deploying, and scaling blockchain apps.",
      link: "https://thirdweb.com/hpp",
      icon: Thirdweb,
    },
    {
      name: "Blocko",
      description: "BLOCKO commits engineering resources to build the AERGO and scale enterprise deployments.",
      link: "https://blocko.io",
      icon: Blocko,
    },
  ],
  benefits: [
    "Low transaction costs and fast finality",
    "EVM compatibility for easy migration",
    "Growing user base and liquidity",
    "Developer grants and support program",
  ],
};

// Governance Page Data
export const governanceData = {
  faq: [
    {
      id: 1,
      question: "What is HPP Governance?",
      answer:
        "HPP Governance is the process where the community creates proposals, discusses changes, and votes on key decisions for the HPP ecosystem. In this portal, governance activity is provided through Agora so users can follow the full proposal lifecycle in one place.",
    },
    {
      id: 2,
      question: "Can I create proposals and vote directly in Agora?",
      answer:
        "Yes. Connect your wallet in Agora, create or open a proposal, and submit your vote from the same interface. Proposal eligibility, quorum, and voting period are defined by governance rules and shown in each proposal detail.",
    },
    {
      id: 3,
      question: "Can I manage proposal drafts in Agora?",
      answer:
        "Yes. Agora supports draft workflows so you can save, edit, and refine proposal content before publishing. This helps teams align on scope and wording before opening a formal vote.",
    },
    {
      id: 4,
      question: "Where can I check proposal status and vote results?",
      answer:
        "Agora shows proposal status (pending, active, passed, failed, cancelled), vote counts, and details for each proposal. You can track progress in real time from the OnGoing Discussions list and each proposal page.",
    },
    {
      id: 5,
      question: "How do I stay updated on new governance activity?",
      answer:
        "Use Agora as your primary governance dashboard for new proposals, status changes, and voting updates. You can also follow official HPP announcement channels for major governance notices.",
    },
  ],
};

// Bridge Page Data
export const bridgeData = {
  arbitrumBridgeTooltip:
    "Withdrawals to Ethereum take about 1 day.",
  superbridgeTooltip:
    "Withdrawals to Ethereum take 1 to 5 days.",
  faq: [
    {
      id: 1,
      question: "Which bridge should I use?",
      answer:
        "Use the Arbitrum Bridge to move assets between Ethereum and HPP Mainnet (Ethereum L2). Use Superbridge to move HPP between Ethereum and Base.",
    },
    {
      id: 2,
      question: "Is HPP on Base the same HPP token?",
      answer:
        "Yes. HPP on Base is the same HPP token. It is minted only against HPP deposited in the bridge on Ethereum, so the total supply stays at 1,700,000,000 HPP.",
    },
    {
      id: 3,
      question: "Can I bridge directly between HPP Mainnet and Base?",
      answer:
        "There is no direct bridge between HPP Mainnet and Base. The canonical bridges on this page connect Ethereum with HPP Mainnet and Ethereum with Base. To move HPP between HPP Mainnet and Base, bridge it back to Ethereum first and then bridge it to the other network.",
    },
    {
      id: 4,
      question: "How long do transfers take?",
      answer:
        "1) Arbitrum Bridge: Deposits to HPP Mainnet are fast. Withdrawals from HPP Mainnet to Ethereum take about 1 day with Fast Withdrawal.\n2) Superbridge: Deposits from Ethereum to Base do not wait for the finalization window. Withdrawals from Base to Ethereum through the standard bridge wait for Base's finalization window, which is 5 days, or 1 day when both TEE and ZK proofs back the proposal. On Base Mainnet a separate 1-day delay starts when the withdrawal is proved on Ethereum.",
    },
    {
      id: 5,
      question: "Are there fees for using these bridges?",
      answer:
        "Yes. Bridge transactions pay network gas fees. On HPP Mainnet and on Base, network fees are paid in ETH. Depending on the route, Superbridge may also route through third-party bridges, so check the route and fees it shows before you confirm.",
    },
    {
      id: 6,
      question: "Where can I find the official HPP contract addresses?",
      answer:
        "Official HPP token addresses for Ethereum, HPP Mainnet and Base are listed in the HPP documentation at [docs.hpp.io/getting-started/hpp-contracts](https://docs.hpp.io/getting-started/hpp-contracts). Check the contract address, not the token name, before you add or send HPP.\n\n- Ethereum: 0xe33fbE7584EB79e2673abe576B7AC8C0De62565c\n- HPP Mainnet: 0xB48334E7938367bC24Fe1F19000D6f06C622E6c7\n- Base: 0xE9BB73eD2EC7B9F0BE463ce8aF24f2cF0ae7CCE6",
    },
    {
      id: 7,
      question: "How do I add HPP Mainnet to my wallet?",
      answer:
        "HPP Mainnet uses Chain ID 190415 and ETH as its gas token. You can add it in one click from Chainlist ([chainlist.org/chain/190415](https://chainlist.org/chain/190415)) or add it manually with the RPC endpoint https://mainnet.hpp.io. See the Network Information page in the HPP documentation for details.",
    },
    {
      id: 8,
      question: "Are these bridges operated by HPP?",
      answer:
        "No. The Arbitrum Bridge and Superbridge are independent services. HPP links to them for your convenience but does not operate, control or guarantee them, and is not responsible for their security or for any loss from using them.",
    },
  ],
};

// Migration Page Data
export const migrationData = {
  faq: [
    {
      id: 1,
      question: "Why do I need to migrate my tokens?",
      answer:
        "With the launch of the HPP Public Mainnet, AERGO and AQT tokens are being unified into the new HPP token economy. Migration ensures your tokens are fully functional across governance, listings, and the broader ecosystem.",
    },
    {
      id: 2,
      question: "Which tokens can be migrated?",
      answer: "• AERGO Native\n• AERGO ERC-20\n• AQT ERC-20\n\nAll of these will be migrated into the HPP tokens.",
    },
    {
      id: 3,
      question: "What are the steps of migration?",
      answer:
        "Step 1: Initiate Swap\n• Convert your AERGO(Native/ERC-20) and AQT(ERC-20 only) into HPP(ETH).\n• This step consolidates all legacy assets under a single format for security and consistency.\n\nStep 2: Complete Swap\n• Convert your HPP(ETH) tokens into HPP(HPP Mainnet).\n• The HPP(HPP Mainnet) token is the primary currency for exchange listings, DAO governance, and ecosystem participation.\n\nOnly after this step are your tokens fully usable within the HPP Public Mainnet.",
    },
    {
      id: 4,
      question: "Why is a two-step process required?",
      answer:
        "The two-step structure ensures maximum security and integrity of the migration. By unifying all legacy tokens into HPP(ETH) first, the process prevents fragmentation and enables a controlled, transparent final migration into the HPP Public Mainnet.",
    },
    {
      id: 5,
      question: "What happens if I only complete Step 1?",
      answer:
        "If you stop at Step 1, you will hold HPP(ETH), which is valid but not the primary utility token. To participate in governance, exchange listings, or ecosystem dApps, you must complete Step 2 to obtain HPP(HPP Mainnet).",
    },
    {
      id: 6,
      question: "Will there be a deadline for migration?",
      answer:
        "Migration will remain open for a sufficient period to ensure all users can complete it safely. Deadlines, if any, will be announced well in advance through official channels.",
    },
    {
      id: 7,
      question: "Where can I find the migration portal?",
      answer:
        "The official migration portal link will be published on the official HPP website and social channels. Always ensure to use the official link to avoid phishing risks.",
    },
  ],
};

// Staking Page Data
export const stakingData = {
  preRegistration: {
    faq: [
      {
        id: 1,
        question: "What are the benefits of pre-registration?",
        answer:
          "Pre-registering gives you access to the final boosted APR, early launch notifications, and priority access when staking opens.\nSince APR increases as more users register, joining early is always beneficial.",
      },
      {
        id: 2,
        question: "How is the APR determined?",
        answer:
          "APR increases based on the total number of pre-registered wallets.\n\nAPR Tiers:\n• Base APR: 10%\n• 201~400 Wallets: 12% APR\n• 401~600 Wallets: 14% APR\n• 601~800 Wallets: 16% APR\n• 801~1000 Wallets: 18% APR\n• 1,000+ Wallets: 20% APR (Max)\n\nThe final APR is fixed at the end of the pre-registration period.",
      },
      {
        id: 3,
        question: "What do I need to pre-register?",
        answer: "Only your ETH wallet address. No deposit or staking is required during pre-registration.",
      },
      {
        id: 4,
        question: "When does actual staking begin?",
        answer:
          "TBD. You will receive a notification once staking opens. Stake using the same wallet you pre-registered with to receive the final APR.",
      },
      {
        id: 5,
        question: "Do I need to complete staking after pre-registering to receive the APR?",
        answer:
          "Yes. Pre-registration alone does not grant the APR. You must complete the actual staking process with the same wallet you pre-registered once staking opens. Only wallets that stake during the official staking period will receive the final APR.",
      },
      {
        id: 6,
        question: "Why does inviting friends increase the APR?",
        answer:
          "This campaign uses a community-driven APR model. The more wallets that register, the higher the APR for everyone. “The more you bring, the more everyone earns.”",
      },
      {
        id: 7,
        question: "Can I register multiple wallets?",
        answer: "Yes, but duplicate or suspicious wallets may be excluded during verification.",
      },
      {
        id: 8,
        question: "Is my wallet information safe?",
        answer:
          "We only collect public wallet addresses. No private keys are ever requested, and all data is handled securely.",
      },
      {
        id: 9,
        question: "If the APR changes after I pre-register, which APR do I get?",
        answer:
          "All participants receive the same final APR, determined by the total number of wallets at the end of the pre-registration period.",
      },
      {
        id: 10,
        question: "Does pre-registration cost anything?",
        answer: "No. Pre-registration is completely free. You only need tokens once staking begins.",
      },
      {
        id: 11,
        question: "When does pre-registration end?",
        answer:
          "The end date is shown on the campaign page. Only wallets registered before the deadline will qualify for the APR bonus.",
      },
      {
        id: 12,
        question: "How long does the pre-registration bonus last?",
        answer:
          "The bonus APR will continue to be offered until the allocated 1,000,000 HPP pool is fully distributed.",
      },
    ],
  },
  staking: {
    faq: [
      {
        id: 1,
        question: "Can I still stake HPP on HPP Mainnet?",
        answer:
          "No. New staking is closed and Season 4 has been suspended ahead of the HPP Mainnet sunset on February 28, 2027. We will not run a staking season until HPP Mainnet has been sunset, and a new staking season will start on Base afterward.",
      },
      {
        id: 2,
        question: "Is there still a 7-day cooldown after unstaking?",
        answer:
          "No. We have removed the waiting period after unstaking, so unstaked HPP can be claimed right away. Please unstake and claim before Sunday, January 31, 2027 at 15:00 UTC.",
      },
      {
        id: 3,
        question: "Will I receive Season 4 rewards? What if I unstake now?",
        answer:
          "With Season 4 suspended, HPP and CHIP rewards for Season 4 will not be paid. Instead, wallets that staked in Season 4 before the December 28 announcement will receive an additional reward in the new staking season on Base. Unstaking now does not affect your eligibility.",
      },
      {
        id: 4,
        question: "What happens if I don't unstake before January 31, 2027?",
        answer:
          "The staking contract will be paused at 15:00 UTC on Sunday, January 31, 2027, and unstaking or claiming will no longer be available. All remaining staked HPP will be returned in full to the same wallet address on Base in mid-February 2027.",
      },
    ],
  },
};

// Airdrop Page Data — shared FAQ blocks reused by list/detail and campaign-specific pages
export const airdropSharedFaq = {
  hppToken: {
    id: 1,
    question: "What is the $HPP Token?",
    answer:
      "The $HPP token is the native utility and governance token of the HPP ecosystem. It is used for staking, governance participation, ecosystem incentives, and accessing various services across HPP and its partner dApps.",
  },
  maximizeRewards: {
    id: 4,
    question: "After claiming the airdrop rewards, how can I maximize my rewards?",
    answer:
      "After claiming your $HPP airdrop, you can stake your tokens to earn additional rewards. In general, staking earlier and staking larger amounts increases your potential returns.\n\nCurrently, you can earn up to 39% APR (Season 4) in additional rewards on top of your claimed amount, depending on the staking program and its conditions. With each new staking season, APRs are designed to increase over time, unlocking higher reward potential for continued participation.",
  },
  checkClaimed: {
    id: 5,
    question: "How can I check the tokens I've already claimed in my wallet?",
    answer:
      "Once tokens are claimed, they are sent directly to your connected wallet and can be viewed in your wallet balance. If the tokens are not visible, add the official token contract address manually or verify the transaction using a blockchain explorer.\n\nFollow the [guideline](https://docs.hpp.io/getting-started/connect-to-hpp) to connect your wallet to the HPP platform.",
  },
} as const;

export const airdropData = {
  faq: [
    airdropSharedFaq.hppToken,
    {
      id: 2,
      question: "Who is eligible to claim the $HPP Airdrop?",
      answer:
        "Eligibility depends on specific airdrop campaigns. Generally, users who participated in HPP governance votes, ecosystem activities, or official HPP programs may qualify. To confirm, simply connect the wallet you used during the campaign.",
    },
    {
      id: 3,
      question: "What is the deadline to claim the $HPP Airdrop?",
      answer:
        "Airdrop claims will be available from 2026.2.23, 08:00 UTC to 2028.2.23, 08:00 UTC. The claim window has been extended to the vesting period plus an additional 3 months, ensuring that all eligible participants have sufficient time to receive their allocation.",
    },
    airdropSharedFaq.maximizeRewards,
    airdropSharedFaq.checkClaimed,
  ],
};

// Common UI Data
export const commonData = {
  // Shared data across pages can be added here
};

// Social Links (used in Sidebar and elsewhere)
export const socialLinks = [
  {
    label: "Twitter",
    href: "https://x.com/aergo_io",
    Icon: TwitterIcon,
    MobileIcon: MobileTwitterIcon,
  },
  {
    label: "HPP Blog",
    href: "https://blog.hpp.io",
    Icon: BlogIcon,
    MobileIcon: BlogIcon,
  },
  {
    label: "Telegram",
    href: "https://t.me/aergoofficial",
    Icon: TelegramIcon,
    MobileIcon: MobileTelegramIcon,
  },
];
