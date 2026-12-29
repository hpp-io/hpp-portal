'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { SUNSET_ANNOUNCEMENT_URL } from '@/config/sunset';

const DISMISSED_KEY = 'hpp_sunset_notice_dismissed_v1';

/** First-visit notice layer for the HPP Mainnet sunset. Stays closed once dismissed in this browser. */
export default function SunsetNoticeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(DISMISSED_KEY)) return;
    } catch {
      // storage unavailable: show the notice
    }
    setOpen(true);
  }, []);

  if (!open) return null;

  const close = () => {
    try {
      window.localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // ignore
    }
    setOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Moving the HPP Stack to Base and Sunsetting HPP Mainnet"
      onClick={close}
    >
      <div
        className="relative max-h-full w-full max-w-[574px] overflow-y-auto border border-white/30 bg-black px-[27px] pb-7 pt-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-3 top-3 cursor-pointer p-1.5 text-white transition-opacity hover:opacity-70"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <a href={SUNSET_ANNOUNCEMENT_URL} target="_blank" rel="noopener noreferrer" className="block">
          <Image
            src="/sunset_popup.png"
            alt="HPP Stack moving to Base. HPP Mainnet sunset on Feb 28, 2027."
            width={1024}
            height={1024}
            className="mx-auto h-auto max-h-[52vh] w-auto max-w-full"
            priority
          />
        </a>
        <h2 className="mt-6 text-center text-2xl font-[900] leading-[1.3] text-white max-[480px]:text-xl">
          Moving the HPP Stack to Base
          <br />
          and Sunsetting HPP Mainnet
        </h2>
        <div className="mt-5 flex justify-center">
          <a
            href={SUNSET_ANNOUNCEMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#5DF23F] px-6 py-3 text-base font-semibold leading-none text-black transition-opacity hover:opacity-90"
          >
            Go to Announcement
          </a>
        </div>
      </div>
    </div>
  );
}
