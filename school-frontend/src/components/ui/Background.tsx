export default function Background() {
  return (
    <div className=" pointer-events-none overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#eef2ff" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g1)" />
        <g opacity="0.05" transform="translate(40,40)">
          <rect x="100" y="120" width="240" height="160" rx="8" fill="#111827" />
          <circle cx="1200" cy="140" r="36" fill="#111827" />
        </g>
      </svg>
    </div>
  );
}
