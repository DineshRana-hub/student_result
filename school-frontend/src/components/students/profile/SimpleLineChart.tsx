"use client";

import React from "react";

/**
 * Small responsive SVG line chart.
 * data: { label, value }[]
 */
export default function SimpleLineChart({ data }: { data: { label: string; value: number }[] }) {
  if (!data || data.length === 0) {
    return <div className="text-sm text-gray-500">No chart data</div>;
  }

  const width = 600;
  const height = 140;
  const padding = 24;

  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = data.map((d, i) => {
    const x = padding + (i * (width - padding * 2)) / (data.length - 1);
    const y = padding + (1 - (d.value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  const polyline = points.join(" ");

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="140" role="img" aria-label="Performance line chart">
        {/* grid lines */}
        <g stroke="#eef2f7" strokeWidth="1">
          <line x1={padding} x2={width - padding} y1={padding} y2={padding} />
          <line x1={padding} x2={width - padding} y1={height/2} y2={height/2} />
          <line x1={padding} x2={width - padding} y1={height - padding} y2={height - padding} />
        </g>

        {/* line */}
        <polyline fill="none" stroke="#34d399" strokeWidth={3} points={polyline} strokeLinecap="round" strokeLinejoin="round" />

        {/* area fill */}
        <polygon points={`${points.join(" ")} ${width - padding},${height - padding} ${padding},${height - padding}`} fill="#dcfce7" opacity="0.45" />

        {/* points */}
        {data.map((d, i) => {
          const [x, y] = points[i].split(",").map(Number);
          return <circle key={i} cx={x} cy={y} r={4} fill="#059669" stroke="#fff" strokeWidth={1.5} />;
        })}

        {/* labels */}
        {data.map((d, i) => {
          const x = padding + (i * (width - padding * 2)) / (data.length - 1);
          return <text key={i} x={x} y={height - 6} fontSize={10} textAnchor="middle" fill="#6b7280">{d.label}</text>;
        })}
      </svg>
    </div>
  );
}
