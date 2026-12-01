"use client";

/**
 * Flat dotted world map with an animated shipping route.
 * Land dots are generated once from the same continent outlines the globe uses.
 * The ship rides a curved route; the travelled part glows, the rest flows as a dashed line.
 * `dark` gives the night-mode look used in the hero and the tracker result.
 */
import { useEffect, useId, useMemo } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { LAND, inside } from "./globe";

export type Port = { name: string; lon: number; lat: number };

export const MAP_W = 720;
export const MAP_H = 260;
export const px = (lon: number) => ((lon + 180) / 360) * MAP_W;
export const py = (lat: number) => ((75 - lat) / 130) * MAP_H;

let dotCache: [number, number][] | null = null;
export function landDots() {
  if (dotCache) return dotCache;
  const out: [number, number][] = [];
  for (let lat = 72; lat >= -54; lat -= 3) {
    for (let lon = -178; lon <= 178; lon += 3) {
      if (LAND.some((p) => inside(lon, lat, p))) out.push([px(lon), py(lat)]);
    }
  }
  dotCache = out;
  return out;
}

/** quadratic arc between two ports, bulging upwards */
export function arc(a: Port, b: Port, lift = 0.28) {
  const ax = px(a.lon);
  const ay = py(a.lat);
  const bx = px(b.lon);
  const by = py(b.lat);
  const dist = Math.hypot(bx - ax, by - ay);
  const cx = (ax + bx) / 2;
  const cy = Math.min(ay, by) - Math.max(26, dist * lift);
  return { ax, ay, bx, by, cx, cy, d: `M${ax},${ay} Q${cx},${cy} ${bx},${by}` };
}

export function WorldMap({
  from,
  to,
  progress,
  className,
  dark = false,
}: {
  from: Port;
  to: Port;
  /** 0..1 position of the ship along the route */
  progress: number;
  className?: string;
  dark?: boolean;
}) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const dots = useMemo(landDots, []);
  const { ax, ay, bx, by, cx, cy, d } = arc(from, to);

  const t = useMotionValue(0);
  const x = useTransform(t, (v) => (1 - v) ** 2 * ax + 2 * (1 - v) * v * cx + v * v * bx);
  const y = useTransform(t, (v) => (1 - v) ** 2 * ay + 2 * (1 - v) * v * cy + v * v * by);
  const rot = useTransform(t, (v) => {
    const dx = 2 * (1 - v) * (cx - ax) + 2 * v * (bx - cx);
    const dy = 2 * (1 - v) * (cy - ay) + 2 * v * (by - cy);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  });

  useEffect(() => {
    if (reduce) {
      t.set(progress);
      return;
    }
    t.set(0);
    const c = animate(t, progress, { duration: 2.6, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [progress, ax, ay, bx, by, reduce, t]);

  const land = dark ? "#35609f" : "#b9c9e2";
  const routeBase = dark ? "#5f89cc" : "#9db3d3";
  const labelBg = dark ? "#0b2a5c" : "#fff";
  const labelLine = dark ? "#2d5aa0" : "#dfe7f3";
  const labelText = dark ? "#e8f1ff" : "#022350";

  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      className={className}
      role="img"
      aria-label={`Route from ${from.name} to ${to.name}`}
    >
      <defs>
        <filter id={`g${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g fill={land} opacity={dark ? 0.9 : 1}>
        {dots.map(([dx, dy], i) => (
          <circle key={i} cx={dx} cy={dy} r="1.35" />
        ))}
      </g>

      {/* remaining route flows */}
      <path d={d} fill="none" stroke={routeBase} strokeWidth="1.8" className="flow-dash" />
      {/* travelled route */}
      <motion.path
        d={d}
        fill="none"
        stroke="#FA7F63"
        strokeWidth="3"
        strokeLinecap="round"
        filter={dark ? `url(#g${uid})` : undefined}
        style={{ pathLength: t }}
      />

      {/* ports */}
      {[
        { p: from, x: ax, y: ay, c: dark ? "#7fd3ff" : "#022350" },
        { p: to, x: bx, y: by, c: dark ? "#7fd3ff" : "#1d5fd6" },
      ].map(({ p, x: qx, y: qy, c }) => (
        <g key={p.name}>
          <circle cx={qx} cy={qy} r="9" fill={c} opacity="0.2">
            <animate attributeName="r" values="5;16;5" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.35;0;0.35" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx={qx} cy={qy} r="4.5" fill={dark ? "#0b2a5c" : "#fff"} stroke={c} strokeWidth="2.4" />
          <g transform={`translate(${qx},${qy - 14})`}>
            <rect
              x={-(p.name.length * 3.1 + 7)}
              y="-9"
              width={p.name.length * 6.2 + 14}
              height="16"
              rx="8"
              fill={labelBg}
              stroke={labelLine}
            />
            <text textAnchor="middle" y="2.5" fontSize="8.5" fontWeight="600" fill={labelText}>
              {p.name}
            </text>
          </g>
        </g>
      ))}

      {/* ship with radar ring */}
      <motion.g style={{ x, y }}>
        <circle r="10" fill="#FA7F63" opacity="0.25">
          <animate attributeName="r" values="6;22;6" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle r="14" fill="none" stroke="#FA7F63" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.7">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite" />
        </circle>
        <motion.g style={{ rotate: rot }}>
          <path
            d="M-9,-3.5 L7,-3.5 L11,0 L7,3.5 L-9,3.5 Z"
            fill={dark ? "#ffffff" : "#022350"}
            stroke={dark ? "#022350" : "#fff"}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="-5" y="-2" width="3" height="4" rx="0.8" fill="#FA7F63" />
          <rect x="-1" y="-2" width="3" height="4" rx="0.8" fill="#2f8fd0" />
        </motion.g>
      </motion.g>
    </svg>
  );
}
