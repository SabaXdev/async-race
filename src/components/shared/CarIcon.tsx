interface CarIconProps {
  color: string;
  width?: number;
}

export function CarIcon({ color, width = 80 }: CarIconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40" width={width} aria-hidden="true">
      <rect x="10" y="15" width="80" height="18" rx="5" fill={color} />
      <rect x="25" y="8" width="45" height="14" rx="4" fill={color} />
      <rect x="28" y="10" width="18" height="10" rx="2" fill="rgba(180,220,255,0.6)" />
      <rect x="52" y="10" width="15" height="10" rx="2" fill="rgba(180,220,255,0.6)" />
      <circle cx="28" cy="34" r="6" fill="#222" stroke="#555" strokeWidth="1.5" />
      <circle cx="28" cy="34" r="3" fill="#444" />
      <circle cx="72" cy="34" r="6" fill="#222" stroke="#555" strokeWidth="1.5" />
      <circle cx="72" cy="34" r="3" fill="#444" />
    </svg>
  );
}
