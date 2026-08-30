export function SpiderWeb({ className = "", flip = false }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      {[48, 96, 148, 204, 268].map((r) => (
        <polygon
          key={r}
          points={Array.from({ length: 8 }, (_, i) => {
            const a = (Math.PI / 4) * i - Math.PI / 2;
            return `${160 + Math.cos(a) * r},${160 + Math.sin(a) * r}`;
          }).join(" ")}
          stroke="currentColor"
          strokeWidth="1.1"
        />
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (Math.PI / 4) * i - Math.PI / 2;
        return (
          <line
            key={i}
            x1="160"
            y1="160"
            x2={160 + Math.cos(a) * 268}
            y2={160 + Math.sin(a) * 268}
            stroke="currentColor"
            strokeWidth="1.1"
          />
        );
      })}
    </svg>
  );
}

export function MiniSpider({ className = "" }) {
  return (
    <svg viewBox="0 0 48 32" className={className} fill="currentColor" aria-hidden="true">
      <ellipse cx="24" cy="16" rx="5.2" ry="4.2" />
      <circle cx="24" cy="10.5" r="2.6" />
      <path
        d="M19 14 C8 6 4 4 2 6 M19 16 C7 14 3 16 1 20 M19 18 C8 24 5 27 4 29 M29 14 C40 6 44 4 46 6 M29 16 C41 14 45 16 47 20 M29 18 C40 24 43 27 44 29"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SpiderSvg({ className = "" }) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M256 24c-96 0-160 80-160 160 0 192 80 304 160 304s160-112 160-304c0-80-64-160-160-160zM128 168c7.8 32 35 91.9 96 128l-48 48c-67.7-41.1-64-144-48-176zm256 0c16 32 19.7 134.9-48 176l-48-48c61-36.1 88.2-96 96-128z" />
    </svg>
  );
}
