export default function LogoMark({ className = "w-8 h-8", title = "es-tradez" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="2.5" y="2.5" width="59" height="59" rx="14" fill="#101A20" stroke="#285448" strokeWidth="1.2" />
      <path fill="#fff" d="M12 16h18v6H18v7h10v6H18v7h12v6H12z" />
      <path
        fill="#25DEA0"
        d="M50 16H39a7 7 0 0 0-7 7v5a7 7 0 0 0 7 7h5c1.4 0 2 .6 2 2v3c0 1.4-.6 2-2 2H32v6h12a8 8 0 0 0 8-8v-4a7 7 0 0 0-7-7h-5c-1.4 0-2-.6-2-2v-3c0-1.4.6-2 2-2h10z"
      />
      <rect x="53" y="12" width="3" height="3" fill="#25DEA0" />
    </svg>
  );
}