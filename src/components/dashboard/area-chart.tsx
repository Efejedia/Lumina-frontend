'use client';

import { useMemo, useState } from 'react';
import { m as motion } from 'framer-motion';

interface Point {
  label: string;
  conversations: number;
  resolved: number;
}

const W = 640;
const H = 240;
const PAD = { t: 16, r: 12, b: 28, l: 36 };

export function AreaChart({ data }: { data: Point[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.ceil(Math.max(...data.map((d) => d.conversations)) / 50) * 50;
  const x = (i: number) => PAD.l + (i / (data.length - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);

  // Paths only depend on data, so hovering (which re-renders on every mouse move) doesn't rebuild them.
  const { allPath, resolvedPath, area } = useMemo(() => {
    const px = (i: number) => PAD.l + (i / (data.length - 1)) * (W - PAD.l - PAD.r);
    const py = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
    const build = (key: 'conversations' | 'resolved') =>
      data.map((d, i) => `${i === 0 ? 'M' : 'L'}${px(i).toFixed(1)} ${py(d[key]).toFixed(1)}`).join(' ');
    const all = build('conversations');
    return {
      allPath: all,
      resolvedPath: build('resolved'),
      area: `${all} L${px(data.length - 1)} ${H - PAD.b} L${px(0)} ${H - PAD.b} Z`,
    };
  }, [data, max]);
  const ticks = [0, 0.5, 1].map((t) => Math.round(max * t));
  const active = hover !== null ? data[hover] : null;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Conversations and AI-resolved conversations over the last 14 days"
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          const i = Math.round(((px - PAD.l) / (W - PAD.l - PAD.r)) * (data.length - 1));
          setHover(Math.min(data.length - 1, Math.max(0, i)));
        }}
      >
        <defs>
          <linearGradient id="area-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#4A8A6D" stopOpacity=".28" />
            <stop offset="100%" stopColor="#4A8A6D" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="#E5DECC" strokeDasharray="3 4" />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#85837A">{t}</text>
          </g>
        ))}
        <motion.path d={area} fill="url(#area-fill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} />
        <motion.path
          d={allPath}
          fill="none"
          stroke="#2A6B50"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
        <motion.path
          d={resolvedPath}
          fill="none"
          stroke="#C98A2B"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease: 'easeOut' }}
        />
        {[0, Math.floor(data.length / 2), data.length - 1].map((i) => (
          <text key={i} x={x(i)} y={H - 8} textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'} fontSize="11" fill="#85837A">
            {data[i].label}
          </text>
        ))}
        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={H - PAD.b} stroke="#A8CBB8" />
            <circle cx={x(hover)} cy={y(data[hover].conversations)} r="4.5" fill="#2A6B50" stroke="#fff" strokeWidth="2" />
            <circle cx={x(hover)} cy={y(data[hover].resolved)} r="4" fill="#C98A2B" stroke="#fff" strokeWidth="2" />
          </g>
        )}
      </svg>
      {active && (
        <div
          className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-xl border border-line bg-white px-3 py-2 text-xs shadow-soft"
          style={{ left: `${(x(hover!) / W) * 100}%` }}
        >
          <p className="font-medium">{active.label}</p>
          <p className="text-bottle-500">{active.conversations} conversations</p>
          <p className="text-amber-700">{active.resolved} resolved by Lumina</p>
        </div>
      )}
    </div>
  );
}
