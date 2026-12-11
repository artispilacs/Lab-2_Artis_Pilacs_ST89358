import React from 'react';

// Responsive Baltic coast illustration for the maintenance overview.
export default function Coast() {
  return <svg className="coast" viewBox="0 0 590 212" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
    <defs>
      <linearGradient id="tide"><stop stopColor="#88d5ed" stopOpacity="0"/><stop offset="1" stopColor="#74c7e4"/></linearGradient>
      <linearGradient id="cliff"><stop stopColor="#2b758f" stopOpacity="0"/><stop offset=".45" stopColor="#296980"/><stop offset="1" stopColor="#164e70"/></linearGradient>
    </defs>
    <circle cx="408" cy="93" r="79" fill="#fff3cd"/>
    <path d="M66 157q41-9 70-6l65-6 39-9 59-4 60 3 81 13 54-19 38-1 58-13v51H66" fill="#a6d9e3"/>
    <path d="M0 155H590V212H0Z" fill="url(#tide)"/>
    <g fill="#fff" opacity=".8"><path d="M173 94q1-11 20-12 21-28 44-1 18-3 22 13Z"/><path d="M447 67h99q-5-9-24-11-17-20-38 0-23-1-37 11Z"/></g>
    <g fill="none" stroke="#316583" strokeWidth="2.4" strokeLinecap="round">
      <path d="M264 50q11-1 18 7 3-10 15-13M302 70q7 0 12 5 3-7 11-9M200 37q10-2 17 6 6-10 15-11"/>
    </g>
    <path d="M520 156v-32l6-12 4 17 5-23 6 20 3-14 3 16 6-25 5 18 4-11 8 15 6-32 8 20 6-11v53Z" fill="#488a86"/>
    <path d="M308 162l44-9 31-23 32 7 29-8 9 11 46-3 13 8 78-14v43Z" fill="#5b927d"/>
    <path d="M378 141l13-94h22l14 94Z" fill="#fff"/>
    <path d="M402 47h11l14 94h-25Z" fill="#dae4ed"/>
    <path d="M386 82h32l4 26h-40Z" fill="#e45342"/>
    <path d="M402 82h16l4 26h-20Z" fill="#b63f3f"/>
    <path d="M384 48h36l-2 8h-32ZM389 27h26v21h-26Z" fill="#133b5e"/>
    <path d="M392 31h20v12h-20Z" fill="#ffdb75"/>
    <path d="M384 28l18-13 18 13Z" fill="#d94938"/>
    <path d="M402 9v8m-4 13v14m8-14v14m-24 4v-8h40v8m-36-8v8m31-8v8" stroke="#123956" strokeWidth="2" fill="none"/>
    <path d="M398 67h7v10h-7Zm0 26h7v10h-7Zm-2 48v-14a6 6 0 0 1 12 0v14Z" fill="#214566"/>
    <path d="M435 142v-24h42v24Z" fill="#fcf5e5"/><path d="M468 143v-25l11-12 12 12v25Z" fill="#c6dce1"/>
    <path d="M429 119l11-14h40l-11 14Z" fill="#cf5141"/><path d="M478 106l14 14m-48 5v8m12-8v8m24-8v16" stroke="#214566" strokeWidth="4"/>
    <path d="M222 182l53-8 36-14 20 2 15-11 49-9 31-5 40 4 28 11 38 3 38-21 20-4v60Z" fill="url(#cliff)"/>
    <path d="M318 184l24-15 32-1 21-12 13 7 17-5 27 9 48 4 20-5 23 5 47-12v53H393l-16-9 29-5Z" fill="#124669"/>
    <g stroke="white" opacity=".8" fill="none" strokeWidth="2" strokeLinecap="round">
      <path d="M135 178h53m-35 11h30m18-22h40m-23 27h85m22 8h44M93 204h88m46-21h41m13 5h64m-181-26h31"/>
    </g>
    <path d="M138 166h23l-5 6h-13Zm5-2 5-22h4l5 22Z" fill="#de5541"/>
    <path d="M150 141v-9m-6 23h12m-13 6h14" stroke="#164366" strokeWidth="2"/>
  </svg>
}
