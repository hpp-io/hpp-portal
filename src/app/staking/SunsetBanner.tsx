'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import { SUNSET_ANNOUNCEMENT_URL } from '@/config/sunset';

/** Top banner of the staking page during the HPP Mainnet sunset. */
export default function SunsetBanner({ paused }: { paused: boolean }) {
  const title = paused ? 'HPP Mainnet Staking Contract Is Paused' : 'HPP Mainnet Staking Is Closing';
  const body = paused
    ? 'The HPP Mainnet staking contract is paused. All remaining staked HPP will be returned to the same wallet address on Base in mid-February 2027.'
    : 'Season 4 has been suspended ahead of the HPP Mainnet sunset on Feb 28, 2027. New staking is closed. The unstaking cooldown has been removed so you can unstake and claim immediately. Claim Seasons 1–3 rewards by Jan 29, 2027 (14:59 UTC) and unstake and claim your HPP by Jan 31, 2027 (15:00 UTC).';
  const tag = paused ? 'Stage 2 · After Jan 31, 2027 15:00 UTC' : 'Stage 1 · Now – Jan 31, 2027 15:00 UTC';
  const tone = paused
    ? 'border-[#FF5C5C]/40 bg-[#2a1214] text-[#FF8A8A]'
    : 'border-[#FFB020]/40 bg-[#2a2010] text-[#FFC457]';

  return (
    <div className="px-5 max-w-6xl mx-auto w-full pt-5">
      <div
        className={`flex flex-col gap-4 rounded-[8px] border px-5 py-5 min-[810px]:flex-row min-[810px]:items-center ${tone}`}
        role="status"
      >
        <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 min-[810px]:inline-flex">
          {paused ? (
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v4m0 4h.01M10.3 3.9L2.6 17.5A2 2 0 004.3 20.5h15.4a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"
              />
            </svg>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full border border-current px-2.5 py-1 text-xs font-semibold leading-none">
            {tag}
          </span>
          <div className="mt-2 text-xl font-[900] leading-[1.3] text-white">{title}</div>
          <p className="mt-1.5 text-sm leading-[1.5] text-[#d9d9d9]">{body}</p>
        </div>
        <Button variant="white" size="md" href={SUNSET_ANNOUNCEMENT_URL} external className="shrink-0 self-start min-[810px]:self-center">
          Go to Announcement
        </Button>
      </div>
    </div>
  );
}
