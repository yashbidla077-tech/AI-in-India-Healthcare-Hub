import { useState } from 'react';
import {
  ABHA_GROWTH_DATA,
  ESANJEEVANI_DEMOGRAPHICS,
  ESANJEEVANI_METRICS,
  INFRASTRUCTURE_METRICS,
} from '../data/platformData';

export function IndiaHealthDashboard() {
  const [hoveredIdx, setHoveredIdx] = useState<number>(ABHA_GROWTH_DATA.length - 1);
  const [activeTab, setActiveTab] = useState<'abdm' | 'esanjeevani'>('abdm');

  const svgWidth = 640;
  const svgHeight = 260;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 40;
  const innerW = svgWidth - padLeft - padRight;
  const innerH = svgHeight - padTop - padBottom;
  const maxVal = 110;

  const getX = (idx: number) =>
    padLeft + (idx / (ABHA_GROWTH_DATA.length - 1)) * innerW;
  const getY = (val: number) =>
    padTop + innerH - (val / maxVal) * innerH;

  const linePoints = ABHA_GROWTH_DATA.map((pt, idx) => `${getX(idx)},${getY(pt.accountsCrore)}`).join(' ');
  const areaPath = `M ${getX(0)},${getY(0)} L ${ABHA_GROWTH_DATA.map(
    (pt, idx) => `${getX(idx)},${getY(pt.accountsCrore)}`
  ).join(' L ')} L ${getX(ABHA_GROWTH_DATA.length - 1)},${getY(0)} Z`;

  const selectedPoint = ABHA_GROWTH_DATA[hoveredIdx];

  return (
    <div className="bg-white dark:bg-[#0D1D33] border border-[#DCE5EE] dark:border-[#1E3554] rounded-xl overflow-hidden">
      {/* Header + interactive segmented control */}
      <div className="px-6 py-5 border-b border-[#DCE5EE] dark:border-[#1E3554] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF]">
            Verified Public Health Data · Source: PIB / NHA / MoHFW
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A192F] dark:text-white mt-0.5">
            India Digital Health Infrastructure Dashboard
          </h3>
        </div>
        <div
          role="tablist"
          aria-label="Dashboard dataset view"
          className="inline-flex items-center gap-1 p-1 bg-[#F4F7FA] dark:bg-[#0A192F] border border-[#DCE5EE] dark:border-[#1E3554] rounded-lg self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'abdm'}
            onClick={() => setActiveTab('abdm')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'abdm'
                ? 'bg-white dark:bg-[#17325C] text-[#0A192F] dark:text-white shadow-sm'
                : 'text-[#475569] dark:text-slate-400 hover:text-[#0A192F] dark:hover:text-white'
            }`}
          >
            ABDM &amp; ABHA
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'esanjeevani'}
            onClick={() => setActiveTab('esanjeevani')}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'esanjeevani'
                ? 'bg-white dark:bg-[#17325C] text-[#0A192F] dark:text-white shadow-sm'
                : 'text-[#475569] dark:text-slate-400 hover:text-[#0A192F] dark:hover:text-white'
            }`}
          >
            eSanjeevani
          </button>
        </div>
      </div>

      {activeTab === 'abdm' ? (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive SVG area chart */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <p className="text-sm font-semibold text-[#0A192F] dark:text-white">
                  Cumulative ABHA Accounts (2021–2026)
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                  Hover or focus any year to inspect milestone context
                </p>
              </div>
              <div className="text-right">
                <span className="font-mono text-2xl font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                  {selectedPoint.accountsCrore.toFixed(selectedPoint.year === '2026' ? 2 : 1)}
                </span>
                <span className="font-mono text-xs text-[#64748B] dark:text-slate-400 ml-1">
                  Cr · {selectedPoint.year}
                </span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto min-w-[320px]"
                role="img"
                aria-label="Cumulative ABHA health account creation from 2021 to 2026 in crores"
              >
                <defs>
                  <linearGradient id="abhaAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[0, 25, 50, 75, 100].map((tick) => (
                  <g key={tick}>
                    <line
                      x1={padLeft}
                      y1={getY(tick)}
                      x2={svgWidth - padRight}
                      y2={getY(tick)}
                      stroke="currentColor"
                      className="text-[#E2E8F0] dark:text-[#1E3554]"
                      strokeDasharray={tick === 0 ? undefined : '4 4'}
                      strokeWidth="1"
                    />
                    <text
                      x={padLeft - 10}
                      y={getY(tick) + 4}
                      textAnchor="end"
                      className="fill-[#64748B] dark:fill-slate-400 font-mono text-[11px]"
                    >
                      {tick}
                    </text>
                  </g>
                ))}

                {/* Active vertical hairline */}
                <line
                  x1={getX(hoveredIdx)}
                  y1={padTop}
                  x2={getX(hoveredIdx)}
                  y2={getY(0)}
                  stroke="#0D9488"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                <path d={areaPath} fill="url(#abhaAreaFill)" />
                <polyline
                  points={linePoints}
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {ABHA_GROWTH_DATA.map((pt, idx) => {
                  const isActive = idx === hoveredIdx;
                  const cx = getX(idx);
                  const cy = getY(pt.accountsCrore);
                  return (
                    <g
                      key={pt.year}
                      tabIndex={0}
                      role="button"
                      aria-label={`${pt.year}: ${pt.accountsCrore} crore ABHA accounts. ${pt.note}`}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onFocus={() => setHoveredIdx(idx)}
                      onClick={() => setHoveredIdx(idx)}
                      className="cursor-pointer focus:outline-none"
                    >
                      <rect
                        x={cx - 28}
                        y={padTop}
                        width={56}
                        height={innerH + padBottom}
                        fill="transparent"
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 7 : 4.5}
                        className="fill-white dark:fill-[#0D1D33] stroke-[#0D9488] dark:stroke-[#2DD4BF]"
                        strokeWidth={isActive ? 3 : 2}
                      />
                      <text
                        x={cx}
                        y={svgHeight - 12}
                        textAnchor="middle"
                        className={`font-mono text-[11px] ${
                          isActive
                            ? 'fill-[#0A192F] dark:fill-white font-semibold'
                            : 'fill-[#64748B] dark:fill-slate-400'
                        }`}
                      >
                        {pt.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 px-4 py-3 rounded-lg bg-[#F4F7FA] dark:bg-[#0A192F] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#334155] dark:text-slate-200 font-medium">
                {selectedPoint.year} Milestone: {selectedPoint.note}
              </span>
              <span className="font-mono text-[#64748B] dark:text-slate-400 tabular-nums">
                Unit: Crore IDs
              </span>
            </div>
          </div>

          {/* Core registries list */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-semibold text-[#0A192F] dark:text-white">
              National Digital Health Registries &amp; Reach
            </p>
            <div className="divide-y divide-[#DCE5EE] dark:divide-[#1E3554] border-y border-[#DCE5EE] dark:border-[#1E3554]">
              {INFRASTRUCTURE_METRICS.map((item) => (
                <div key={item.label} className="py-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#0A192F] dark:text-slate-100">
                      {item.label}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                  <span className="font-mono text-base font-semibold text-[#0D9488] dark:text-[#2DD4BF] whitespace-nowrap shrink-0 tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
              Note: Figures represent verified cumulative public updates from NHA and PIB releases (2026). These registries form interoperable digital infrastructure rather than standalone AI models.
            </p>
          </div>
        </div>
      ) : (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* eSanjeevani demographics bars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#0A192F] dark:text-white">
                eSanjeevani Teleconsultation Inclusion Indicators
              </p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                Reported demographic share across 50 crore+ total consultations (MoHFW / PIB, 2026)
              </p>
            </div>

            <div className="space-y-6">
              {ESANJEEVANI_DEMOGRAPHICS.map((demo) => (
                <div key={demo.label}>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-[#0A192F] dark:text-slate-100">
                      {demo.label}
                    </span>
                    <span className="font-mono text-xl font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
                      {demo.percent.toFixed(2)}%
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E3554] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0A192F] to-[#0D9488] dark:from-[#0D9488] dark:to-[#2DD4BF] transition-all duration-300"
                      style={{ width: `${demo.percent}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1.5">
                    {demo.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-[#F4F7FA] dark:bg-[#0A192F] text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
              eSanjeevani operates as a live telemedicine network staffed by registered healthcare providers. It has also begun incorporating AI-assisted Clinical Decision Support System (CDSS) prompts to help clinicians organize differential diagnosis reviews.
            </div>
          </div>

          {/* Operational footprint */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-semibold text-[#0A192F] dark:text-white">
              National Telemedicine Network Scale
            </p>
            <div className="divide-y divide-[#DCE5EE] dark:divide-[#1E3554] border-y border-[#DCE5EE] dark:border-[#1E3554]">
              {ESANJEEVANI_METRICS.map((item) => (
                <div key={item.label} className="py-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-[#334155] dark:text-slate-200">{item.label}</span>
                  <span className="font-mono text-base font-semibold text-[#0A192F] dark:text-white whitespace-nowrap shrink-0 tabular-nums">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
