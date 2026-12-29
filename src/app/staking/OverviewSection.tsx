'use client';

import React, { useMemo, useCallback } from 'react';
import Dropdown from '@/components/ui/Dropdown';
import Button from '@/components/ui/Button';
import FaqSection from '@/components/ui/Faq';
import { stakingData } from '@/static/uiData';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { HPPTickerIcon } from '@/assets/icons';
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, ReferenceDot, AreaChart, Area, Tooltip } from 'recharts';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setIsStatsLoading,
  setTotalStakers,
  setTotalStakedAmount,
  setBaseApr,
  setMaxApr,
  setOverviewTvl,
  setStatsInitialized,
} from '@/store/slices';
import { formatUnits } from 'viem';
import Big from 'big.js';
import dayjs from '@/lib/dayjs';
import { formatTokenBalance } from '@/lib/helpers';
import axios from 'axios';

const PERIODS: Array<{ key: string; label: string }> = [
  { key: '1M', label: '1 Month' },
  { key: '3M', label: '3 Month' },
  { key: '6M', label: '6 Month' },
  { key: '1Y', label: '1 Year' },
  { key: 'ALL', label: 'All' },
];

export default function OverviewSection() {
  const dispatch = useAppDispatch();
  // Redux state
  const topTab = useAppSelector((state) => state.ui.topTab);
  const statsInitialized = useAppSelector((state) => state.overview.statsInitialized);
  const isStatsLoading = useAppSelector((state) => state.overview.isStatsLoading);
  const isChartReady = useAppSelector((state) => state.overview.isChartReady);
  const overviewTvl = useAppSelector((state) => state.overview.overviewTvl);
  const totalStakers = useAppSelector((state) => state.overview.totalStakers);
  const totalStakedAmount = useAppSelector((state) => state.overview.totalStakedAmount);

  // Local state
  const [period, setPeriod] = React.useState<string>('1M');
  const [totalPreRegisteredWallets, setTotalPreRegisteredWallets] = React.useState<number>(0);

  // Responsive layout state (local — no need for global Redux)
  const [chartSideMargin, setChartSideMargin] = React.useState(40);
  const [isNarrow450, setIsNarrow450] = React.useState(false);
  const [isNarrow600, setIsNarrow600] = React.useState(false);
  const [isNarrow900, setIsNarrow900] = React.useState(false);

  React.useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      setChartSideMargin(w <= 600 ? 10 : 40);
      setIsNarrow450(w <= 450);
      setIsNarrow600(w <= 600);
      setIsNarrow900(w <= 900);
    };
    compute();
    let frame: number | null = null;
    const onResize = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { compute(); frame = null; });
    };
    window.addEventListener('resize', onResize);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Stable chart animation key derived from initial TVL data
  const chartAnimKey = useMemo(() => {
    if (!statsInitialized) return null;
    const first = overviewTvl?.[0]?.date || 'init';
    const last = overviewTvl?.[overviewTvl.length - 1]?.date || 'init';
    return `tvl-init-${first}-${last}`;
  }, [statsInitialized, overviewTvl]);

  // Build TVL chart data
  const tvlChartData = useMemo(() => {
    const src = Array.isArray(overviewTvl) ? overviewTvl : [];
    const denom = new Big(10).pow(18);
    return src.map((d) => {
      let tvlNum = 0;
      try {
        tvlNum = parseFloat(new Big(d.value || '0').div(denom).toString());
      } catch {}
      return {
        dateLabel: dayjs(d.date).format('MM/DD'),
        fullLabel: dayjs(d.date).format('YYYY-MM-DD'),
        tvl: tvlNum,
      };
    });
  }, [overviewTvl]);

  // Formatted Total Staked Amount
  const totalStakedAmountDisplay = useMemo(() => {
    try {
      const wei = BigInt((totalStakedAmount || '0').replace(/[^\d]/g, '') || '0');
      const units = formatUnits(wei, 18);
      return formatTokenBalance(units, 2);
    } catch {
      return '0';
    }
  }, [totalStakedAmount]);

  // Format Y-axis tick
  const formatYAxisTick = useCallback((n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toFixed(0);
  }, []);

  // Format number with commas
  const formatNumberWithCommas = useCallback((n: number) => {
    try {
      if (!Number.isFinite(n)) return '0';
      return n.toLocaleString();
    } catch {
      return '0';
    }
  }, []);

  // Render TVL tooltip
  const renderTvlTooltip = useCallback(
    ({ active, payload, label }: { active?: boolean; payload?: Array<{ value?: number; payload?: { fullLabel?: string } }>; label?: string }) => {
      if (!active || !payload || !payload.length) return null;
      const val = Number(payload[0]?.value ?? 0);
      const fullLabel = payload?.[0]?.payload?.fullLabel ?? label;
      return (
        <div
          className="rounded-[6px] border border-[#2D2D2D] bg-[#0f0f0f] px-3 py-2 shadow-lg"
          style={{ pointerEvents: 'none' }}
        >
          <div className="text-xs text-white/70 mb-1">{fullLabel}</div>
          <div className="flex items-center gap-1.5 text-white font-semibold">
            <HPPTickerIcon className="w-4 h-4" />
            <span>{formatNumberWithCommas(val)}</span>
            <span className="text-white/70 text-xs">HPP</span>
          </div>
        </div>
      );
    },
    [formatNumberWithCommas],
  );

  // Fetch overview stats
  const fetchOverviewStats = React.useCallback(async () => {
    try {
      dispatch(setIsStatsLoading(true));
      const apiPeriod = period === 'ALL' ? 'All' : period;
      const apiBaseUrl = process.env.NEXT_PUBLIC_HPP_STAKING_API_URL;
      if (!apiBaseUrl) {
        console.error('NEXT_PUBLIC_HPP_STAKING_API_URL is not set');
        dispatch(setIsStatsLoading(false));
        return;
      }
      const resp = await axios.get(`${apiBaseUrl}/stats`, {
        headers: { accept: 'application/json' },
        params: { period: apiPeriod },
      });
      const data = resp?.data as { success?: boolean; data?: { totalStakers?: number; totalStakedAmount?: string; baseAPR?: number; maxAPR?: number; tvlHistory?: Array<{ date: string; value: string }> } } ?? {};
      if (data?.success && data?.data) {
        const d = data.data;
        if (typeof d.totalStakers === 'number') dispatch(setTotalStakers(d.totalStakers));
        if (typeof d.totalStakedAmount === 'string') dispatch(setTotalStakedAmount(d.totalStakedAmount));
        if (typeof d.baseAPR === 'number') dispatch(setBaseApr(d.baseAPR));
        if (typeof d.maxAPR === 'number') dispatch(setMaxApr(d.maxAPR));
        if (Array.isArray(d.tvlHistory)) dispatch(setOverviewTvl(d.tvlHistory));
      }
    } catch {
      // ignore network errors; keep defaults
    } finally {
      dispatch(setIsStatsLoading(false));
      dispatch(setStatsInitialized(true));
    }
  }, [period, dispatch]);

  // Fetch pre-registration stats
  const fetchPreRegistrationStats = React.useCallback(async () => {
    try {
      const apiBaseUrl = process.env.NEXT_PUBLIC_HPP_STAKING_API_URL;
      if (!apiBaseUrl) {
        console.error('NEXT_PUBLIC_HPP_STAKING_API_URL is not set');
        return;
      }
      const resp = await axios.get(`${apiBaseUrl}/pre-registration/stats`, {
        headers: { accept: 'application/json' },
      });
      const data = resp?.data as { success?: boolean; data?: { totalPreRegisteredWallets?: number } } ?? {};
      if (data?.success && data?.data) {
        const d = data.data;
        if (typeof d.totalPreRegisteredWallets === 'number') {
          setTotalPreRegisteredWallets(d.totalPreRegisteredWallets);
        }
      }
    } catch {
      // ignore network errors; keep defaults
    }
  }, []);

  // Fetch overview stats when period changes or when overview tab is active
  React.useEffect(() => {
    if (topTab === 'overview') {
      fetchOverviewStats();
      fetchPreRegistrationStats();
    }
  }, [fetchOverviewStats, fetchPreRegistrationStats, topTab]);

  return (
    <div className="mx-auto w-full">
      <div className="mt-5 w-full mb-25">
        <div className="rounded-[8px] bg-[#121212] border border-[#2D2D2D] overflow-hidden">
          <div className="px-5 pt-5 pb-0">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[#BFBFBF] text-base font-semibold leading-[1.2] tracking-[0.8px]">
                  Total Value Locked
                </span>
              </div>
              <Dropdown value={period} onChange={setPeriod} options={PERIODS} />
            </div>
          </div>
          <div className="relative h-[240px] min-[1000px]:h-[280px] w-full px-2">
            {!statsInitialized || isStatsLoading ? (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <DotLottieReact src="/lotties/Loading.lottie" autoplay loop style={{ width: 48, height: 48 }} />
              </div>
            ) : isChartReady && tvlChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  key={chartAnimKey ?? 'tvl-init'}
                  data={tvlChartData}
                  margin={{ top: 10, right: chartSideMargin, left: chartSideMargin, bottom: 10 }}
                >
                  <defs>
                    <linearGradient id="tvlFillGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5DF23F" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#5DF23F" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical stroke="#2a2a2a" strokeDasharray="3 6" horizontal={false} />
                  <XAxis
                    dataKey="dateLabel"
                    tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12, dy: 0 }}
                    tickMargin={8}
                    axisLine={false}
                    tickLine={false}
                    interval={
                      isNarrow450 || isNarrow600
                        ? tvlChartData.length > 8
                          ? Math.floor((tvlChartData.length - 1) / 7)
                          : 0
                        : isNarrow900
                          ? tvlChartData.length > 12
                            ? Math.floor((tvlChartData.length - 1) / 11)
                            : 0
                          : tvlChartData.length > 16
                            ? Math.floor((tvlChartData.length - 1) / 15)
                            : 0
                    }
                  />
                  <YAxis
                    tickFormatter={formatYAxisTick}
                    tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
                    width={48}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={renderTvlTooltip} cursor={{ stroke: '#2D2D2D', strokeDasharray: '3 6' }} />
                  <Area
                    type="monotone"
                    dataKey="tvl"
                    stroke="#5DF23F"
                    strokeWidth={1}
                    fill="url(#tvlFillGradient)"
                    fillOpacity={1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    isAnimationActive={true}
                    animationDuration={500}
                    animationEasing="ease-out"
                  />
                  {tvlChartData.length > 0 ? (
                    <ReferenceDot
                      x={tvlChartData[tvlChartData.length - 1].dateLabel}
                      y={tvlChartData[tvlChartData.length - 1].tvl}
                      r={5}
                      fill="#5DF23F"
                      stroke="#e6ffe2"
                      strokeWidth={2}
                      isAnimationActive={true}
                    />
                  ) : null}
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#bfbfbf] text-sm">No TVL data.</div>
            )}
          </div>
          <div className="grid grid-cols-1 border-t border-[#2D2D2D]">
            <div className="p-7.5 min-[900px]:border-l border-[#2D2D2D] flex flex-col items-center justify-center text-center">
              <div className="text-[#bfbfbf] text-base leading-[1.5] tracking-[0.8px]">Total Staked Amount</div>
              <div className="flex items-center gap-1.5 justify-center mt-2.5">
                <HPPTickerIcon className="w-6 h-6" />
                <span className="text-white text-3xl font-semibold leading-[24px]">{totalStakedAmountDisplay}</span>
              </div>
            </div>
          </div>
        </div>
        {/* FAQ */}
        <FaqSection items={stakingData.staking.faq} defaultOpenIds={[1, 2, 3, 4]} className="mt-37.5 max-w-6xl mx-auto w-full" />
      </div>
    </div>
  );
}
