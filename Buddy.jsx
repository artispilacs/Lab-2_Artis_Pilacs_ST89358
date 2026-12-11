import React from 'react';

// Original illustration built from paths, so the artwork stays sharp at any scale.
export default function Buddy() {
  return <svg className="buddy" viewBox="0 0 360 204" aria-hidden="true" fill="none" stroke="#24202d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="187" cy="184" rx="113" ry="7" stroke="none" fill="#6042ac" opacity=".17"/>
    <g strokeWidth="2.4">
      <path d="M56 42q0 17 14 19-14 3-14 19-2-16-15-19 13-2 15-19Z" fill="#fff"/>
      <path d="M305 117q1 14 13 16-12 2-13 16-2-14-13-16 11-2 13-16Z" fill="#ffd45c"/>
      <path d="m88 112-15 8m16 0-5 8M234 22l6-12m3 17 11-7"/>
      <path d="M24 153q28-24 34-10c6 15-30 15-12-1q8-7 23-8M289 53q14-25 34-20" stroke="#8a6cde" strokeDasharray="5 6"/>
    </g>
    <g strokeWidth="5.5">
      <path d="M157 135q-2 22-18 33M204 139q4 13 16 24"/>
      <path d="M133 79q-35 22-43-16M222 88q32 16 49-11"/>
    </g>
    <path d="M91 71C78 70 72 61 74 53q2-6 7 0l3 4-2-17q0-9 7-5l4 15 4-13q5-7 8 1l-4 18q6-10 10-5 5 7-14 20Z" fill="#fffdf8"/>
    <path d="M85 58q11-6 10 5"/>
    <g transform="rotate(10 179 84)">
      <rect x="121" y="28" width="112" height="119" rx="11" fill="#ff9867"/>
      <rect x="118" y="24" width="111" height="119" rx="10" fill="#fffdf4"/>
      <rect x="113" y="20" width="112" height="118" rx="10" fill="#ffda62"/>
      <path d="M129 23v112" strokeWidth="2" opacity=".45"/>
      {[36,52,68,84,100,116].map(y=><g key={y}><circle cx="120" cy={y} r="3" fill="#252134" strokeWidth="1"/><path d={'M120 '+y+'h-12q-6 0-4 5'} strokeWidth="3.6"/></g>)}
      <g fill="#24202d" stroke="none"><ellipse cx="159" cy="74" rx="4.3" ry="9"/><ellipse cx="194" cy="74" rx="4.3" ry="9"/></g>
      <path d="M164 90q13 20 26 0" strokeWidth="3.5"/>
      <g fill="#fd926e" stroke="none"><ellipse cx="146" cy="87" rx="8" ry="4"/><ellipse cx="207" cy="87" rx="8" ry="4"/></g>
      <path d="M186 21v19l7-5 7 5V21Z" fill="#a38bfc"/>
    </g>
    <g transform="rotate(28 273 75)">
      <path d="M266 27h15v78l-8 17-7-17Z" fill="#aa95ff"/>
      <path d="M266 105l7 17 8-17Z" fill="#fff4d8"/>
      <path d="m271 116 2 6 3-6Z" fill="#24202d"/>
      <rect x="266" y="19" width="15" height="17" rx="5" fill="#ff9875"/>
      <path d="M266 32h15v8h-15Z" fill="#fff"/>
      <path d="M273 41v62" strokeWidth="1.6"/>
    </g>
    <path d="M257 86q-3-7 5-15l6-6q7-3 7 4 14 0 12 7l-4 3q4 5-3 9-1 6-12 4Z" fill="#fffdf8"/>
    <path d="M274 69l-4 4m13 6-8-1m5 10-8-2"/>
    <g fill="#ff9165"><path d="M134 160q-4 8-17 6c-18-3-23 12-14 15h39q9-1 7-12l-4-6Z"/><path d="M213 161q-6 11-2 19h41q9-1 5-8-5-9-21-7l-12-8Z"/></g>
    <path d="M100 176h48m63-1h46M119 167l2 5m5-6 2 5m105-6-3 5m10-5-3 5" strokeWidth="2.2"/>
  </svg>
}
