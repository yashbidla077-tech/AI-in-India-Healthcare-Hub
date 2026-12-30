import { useState } from 'react';
import { Activity } from 'lucide-react';
import type { ArtworkKind } from '../types';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'AI India Healthcare Hub',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0A192F] via-[#0F2342] to-[#0D9488]/60 text-white p-6 ${className}`}
      >
        <Activity className="w-8 h-8 text-[#2DD4BF] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-slate-200 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/**
 * Clean geometric clinical SVG illustrations for secondary solution cards
 * beyond the 6-image generation budget, matching the Navy / White / Teal system.
 */
export function SolutionArtwork({ kind, title }: { kind: ArtworkKind; title: string }) {
  return (
    <div
      role="img"
      aria-label={`${title} technical diagram`}
      className="relative w-full h-full bg-[#0A192F] overflow-hidden flex items-center justify-center"
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${kind}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(148,163,184,0.12)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id={`glow-${kind}`} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(20,184,166,0.28)" />
            <stop offset="100%" stopColor="rgba(10,25,47,0)" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${kind})`} />
        <rect width="400" height="300" fill={`url(#glow-${kind})`} />

        {kind === 'assistant' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="78" y="62" width="166" height="58" rx="12" fill="#0F2342" stroke="#14B8A6" strokeWidth="1.5" />
            <line x1="98" y1="84" x2="210" y2="84" stroke="#E2E8F0" strokeWidth="3" strokeOpacity="0.85" />
            <line x1="98" y1="100" x2="176" y2="100" stroke="#94A3B8" strokeWidth="2.5" strokeOpacity="0.7" />

            <rect x="156" y="138" width="166" height="58" rx="12" fill="#13314A" stroke="#2DD4BF" strokeWidth="1.5" />
            <line x1="176" y1="160" x2="294" y2="160" stroke="#F8FAFC" strokeWidth="3" strokeOpacity="0.9" />
            <line x1="176" y1="176" x2="252" y2="176" stroke="#2DD4BF" strokeWidth="2.5" strokeOpacity="0.85" />

            <g stroke="#2DD4BF" strokeWidth="2.2">
              <line x1="145" y1="232" x2="145" y2="220" />
              <line x1="161" y1="238" x2="161" y2="214" />
              <line x1="177" y1="244" x2="177" y2="208" />
              <line x1="193" y1="236" x2="193" y2="216" />
              <line x1="209" y1="248" x2="209" y2="204" />
              <line x1="225" y1="236" x2="225" y2="216" />
              <line x1="241" y1="242" x2="241" y2="210" />
              <line x1="257" y1="232" x2="257" y2="220" />
            </g>
          </g>
        )}

        {kind === 'analytics' && (
          <g fill="none">
            <line x1="58" y1="230" x2="342" y2="230" stroke="#475569" strokeWidth="1.5" />
            <line x1="58" y1="180" x2="342" y2="180" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="58" y1="130" x2="342" y2="130" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="58" y1="80" x2="342" y2="80" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="76" y="176" width="22" height="54" rx="2" fill="#17325C" />
            <rect x="116" y="148" width="22" height="82" rx="2" fill="#17325C" />
            <rect x="156" y="160" width="22" height="70" rx="2" fill="#0F766E" opacity="0.7" />
            <rect x="196" y="122" width="22" height="108" rx="2" fill="#0D9488" opacity="0.8" />
            <rect x="236" y="106" width="22" height="124" rx="2" fill="#14B8A6" opacity="0.85" />
            <rect x="276" y="88" width="22" height="142" rx="2" fill="#2DD4BF" />
            <polyline
              points="87,164 127,138 167,145 207,108 247,94 287,70 326,64"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [87, 164],
              [127, 138],
              [207, 108],
              [287, 70],
              [326, 64],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#0A192F" stroke="#2DD4BF" strokeWidth="2" />
            ))}
          </g>
        )}

        {kind === 'drug-discovery' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g stroke="#14B8A6" strokeWidth="2" strokeOpacity="0.85">
              <polygon points="150,92 184,112 184,152 150,172 116,152 116,112" fill="rgba(20,184,166,0.12)" />
              <polygon points="218,132 252,152 252,192 218,212 184,192 184,152" fill="rgba(20,184,166,0.18)" />
              <polygon points="252,72 286,92 286,132 252,152 218,132 218,92" />
              <line x1="116" y1="112" x2="86" y2="94" />
              <line x1="286" y1="92" x2="316" y2="74" />
              <line x1="252" y1="192" x2="290" y2="214" />
              <line x1="150" y1="172" x2="150" y2="214" />
            </g>
            {[
              [150, 92],
              [184, 152],
              [218, 132],
              [252, 152],
              [218, 212],
              [86, 94],
              [316, 74],
              [290, 214],
              [150, 214],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx === 3 || idx === 1 ? 7 : 5}
                fill={idx === 3 ? '#2DD4BF' : '#0A192F'}
                stroke="#E2E8F0"
                strokeWidth="1.8"
              />
            ))}
          </g>
        )}

        {kind === 'personalized' && (
          <g fill="none" strokeLinecap="round">
            <path
              d="M110 56 C155 96, 155 204, 110 244"
              stroke="#2DD4BF"
              strokeWidth="2.5"
            />
            <path
              d="M190 56 C145 96, 145 204, 190 244"
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeOpacity="0.85"
            />
            {[74, 102, 130, 158, 186, 214, 232].map((y, idx) => (
              <line
                key={y}
                x1={idx % 2 === 0 ? 124 : 136}
                y1={y}
                x2={idx % 2 === 0 ? 176 : 164}
                y2={y}
                stroke={idx === 2 || idx === 4 ? '#2DD4BF' : '#64748B'}
                strokeWidth="1.8"
              />
            ))}
            <rect x="230" y="84" width="110" height="132" rx="10" fill="#0F2342" stroke="#1E3554" strokeWidth="1.5" />
            <circle cx="285" cy="126" r="22" stroke="#14B8A6" strokeWidth="2.5" />
            <path d="M285 104 A22 22 0 0 1 307 126" stroke="#FFFFFF" strokeWidth="2.5" />
            <line x1="250" y1="168" x2="320" y2="168" stroke="#2DD4BF" strokeWidth="3" />
            <line x1="250" y1="184" x2="302" y2="184" stroke="#94A3B8" strokeWidth="2.5" />
            <line x1="250" y1="200" x2="288" y2="200" stroke="#475569" strokeWidth="2.5" />
          </g>
        )}

        {kind === 'telemedicine' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="64" y="82" width="112" height="136" rx="12" fill="#0F2342" stroke="#14B8A6" strokeWidth="1.5" />
            <circle cx="120" cy="126" r="18" stroke="#E2E8F0" strokeWidth="2" />
            <path d="M92 174 C96 154, 144 154, 148 174" stroke="#2DD4BF" strokeWidth="2" />
            <rect x="224" y="82" width="112" height="136" rx="12" fill="#0F2342" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.5" />
            <polyline
              points="238,150 256,150 266,126 278,174 289,138 298,150 322,150"
              stroke="#2DD4BF"
              strokeWidth="2.4"
            />
            <line x1="176" y1="150" x2="224" y2="150" stroke="#E2E8F0" strokeWidth="1.6" strokeDasharray="5 5" />
            <circle cx="200" cy="150" r="10" fill="#0D9488" />
            <path d="M196 150 H204 M200 146 V154" stroke="#FFFFFF" strokeWidth="1.8" />
          </g>
        )}
      </svg>
    </div>
  );
}
