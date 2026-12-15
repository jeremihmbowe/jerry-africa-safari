import type { SVGProps } from 'react'
import { img } from '../lib/img'

type P = SVGProps<SVGSVGElement>

/** Logo mark: Kilimanjaro silhouette, acacia tree and a pop-roof 4x4. */
export function LogoMark(props: P) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <circle cx="32" cy="32" r="30" fill="#1E3524" stroke="#D97706" strokeWidth="2" />
      <circle cx="44" cy="22" r="6" fill="#D97706" opacity="0.9" />
      {/* Kilimanjaro */}
      <path d="M6 42 L20 28 L25 31 L30 25 L36 30 L46 38 L58 42 Z" fill="#2A4A33" />
      <path d="M20 28 L25 31 L30 25 L33 28 L29 29 L25 33 L22 30 Z" fill="#F7F2E8" />
      {/* Acacia */}
      <path d="M15 44 L15 35 M15 37 L11 33 M15 36 L19 32" stroke="#F7F2E8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5 32 C9 28 21 28 25 32 C20 33 10 33 5 32 Z" fill="#F7F2E8" />
      {/* Land Cruiser */}
      <path d="M30 37 h6 l3 -3 h11 v-2 h-12 v2" stroke="#F7F2E8" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M28 46 v-6 l3 -3 h20 v9 Z" fill="#F7F2E8" />
      <path d="M33 39.5 h4 v3 h-5.5 Z M39 39.5 h4.5 v3 H39 Z M45.5 39.5 H50 v3 h-4.5 Z" fill="#1E3524" />
      <circle cx="33" cy="47" r="2.6" fill="#1C1917" stroke="#F7F2E8" strokeWidth="1" />
      <circle cx="47" cy="47" r="2.6" fill="#1C1917" stroke="#F7F2E8" strokeWidth="1" />
      <path d="M6 49 H58" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ light = true }: { light?: boolean }) {
  // The logo artwork has a white background: on dark surfaces it sits in a soft
  // white badge; on light surfaces it multiplies straight into the background.
  return (
    <span
      className={`flex h-11 shrink-0 items-center ${
        light ? 'rounded-xl bg-white px-2 shadow-[0_6px_18px_-10px_rgba(0,0,0,0.6)] ring-1 ring-black/5' : ''
      }`}
    >
      <img
        src={img('logo.jpg', 180)}
        srcSet={`${img('logo.jpg', 180)} 1x, ${img('logo.jpg', 360)} 2x`}
        alt="Jerry Africa"
        width={65}
        height={36}
        decoding="async"
        className="block h-9 w-auto mix-blend-multiply"
      />
    </span>
  )
}

/** Circular rubber-stamp badge with text around the rim. */
export function Stamp({
  text,
  center,
  className = '',
  color = '#D97706',
  id,
}: {
  text: string
  center: 'compass' | 'acacia' | 'peak' | 'cruiser'
  className?: string
  color?: string
  id: string
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={text.replace(/•/g, '').trim()}>
      <defs>
        <path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke={color} strokeWidth="2" strokeDasharray="1 3" />
      <circle cx="60" cy="60" r="53" fill="none" stroke={color} strokeWidth="1.6" />
      <circle cx="60" cy="60" r="34" fill="none" stroke={color} strokeWidth="1.2" />
      <g className="spin-slow" style={{ transformOrigin: '60px 60px' }}>
        <text fill={color} fontSize="9.4" fontWeight="700" letterSpacing="2.2" fontFamily="Montserrat, sans-serif">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </g>
      <g transform="translate(60 60)" stroke={color} fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {center === 'compass' && (
          <>
            <path d="M0 -22 L6 0 L0 22 L-6 0 Z" fill={color} fillOpacity="0.85" />
            <path d="M-22 0 H22" />
            <circle r="3" fill="#F7F2E8" />
          </>
        )}
        {center === 'acacia' && (
          <>
            <path d="M-20 -6 C-10 -14 10 -14 20 -6 C8 -3 -8 -3 -20 -6 Z" fill={color} fillOpacity="0.85" />
            <path d="M0 -4 V18 M0 4 L-8 -4 M0 2 L7 -4 M-14 18 H14" />
          </>
        )}
        {center === 'peak' && (
          <>
            <path d="M-22 14 L-6 -10 L0 -4 L6 -14 L22 14 Z" fill={color} fillOpacity="0.85" />
            <path d="M-6 -10 L-2 -6 L2 -9 L6 -14 L10 -8" stroke="#F7F2E8" />
          </>
        )}
        {center === 'cruiser' && (
          <>
            <path d="M-18 10 V0 L-12 -6 H18 V10 Z" fill={color} fillOpacity="0.85" />
            <path d="M-12 -10 H16 M-10 -10 V-6 M14 -10 V-6" />
            <circle cx="-9" cy="11" r="4" fill="#F7F2E8" />
            <circle cx="11" cy="11" r="4" fill="#F7F2E8" />
          </>
        )}
      </g>
    </svg>
  )
}

/** Hand-drawn compass rose, used as decoration. */
export function CompassRose(props: P) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true" {...props}>
      <circle cx="100" cy="100" r="92" strokeWidth="1.2" strokeDasharray="2 5" />
      <circle cx="100" cy="100" r="78" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="40" strokeWidth="1" />
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i * 10 * Math.PI) / 180
        const r1 = i % 9 === 0 ? 64 : 72
        return <line key={i} x1={100 + Math.sin(a) * r1} y1={100 - Math.cos(a) * r1} x2={100 + Math.sin(a) * 78} y2={100 - Math.cos(a) * 78} strokeWidth="1" />
      })}
      <path d="M100 18 L112 100 L100 182 L88 100 Z" strokeWidth="1.6" />
      <path d="M100 18 L112 100 L100 100 Z" fill="currentColor" fillOpacity="0.6" />
      <path d="M18 100 L100 88 L182 100 L100 112 Z" strokeWidth="1.4" />
      <path d="M42 42 L104 96 L158 158 L96 104 Z" strokeWidth="0.9" opacity="0.6" />
      <path d="M158 42 L104 104 L42 158 L96 96 Z" strokeWidth="0.9" opacity="0.6" />
      <text x="100" y="12" textAnchor="middle" fill="currentColor" stroke="none" fontSize="12" fontWeight="700" fontFamily="Syne, sans-serif">N</text>
    </svg>
  )
}

export function AcaciaTree(props: P) {
  return (
    <svg viewBox="0 0 240 140" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 44 C30 20 80 10 120 12 C164 10 214 22 232 42 C214 52 176 54 140 52 C110 56 60 56 8 44 Z" />
      <path d="M116 138 C118 110 117 80 112 54 L120 54 C124 80 126 110 126 138 Z" />
      <path d="M114 74 C100 64 82 58 66 52 L70 50 C88 54 104 60 116 68 Z" />
      <path d="M122 70 C136 60 156 54 176 50 L174 54 C158 58 140 64 126 74 Z" />
      <path d="M0 138 H240 V140 H0 Z" opacity="0.6" />
    </svg>
  )
}

export function WhatsAppIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.42 9.42 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.38 9.38 0 0 1 2.76 6.68c0 5.2-4.24 9.43-9.45 9.43m8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.66l6.06-1.59a11.34 11.34 0 0 0 5.41 1.38h.01c6.26 0 11.36-5.1 11.37-11.36 0-3.04-1.18-5.89-3.33-8.04" />
    </svg>
  )
}

export function Arrow(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Check(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  )
}

export function Pin(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  )
}
