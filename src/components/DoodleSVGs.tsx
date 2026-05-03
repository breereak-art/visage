import { CSSProperties } from "react";

type DoodleProps = { className?: string; size?: number; style?: CSSProperties };

const SquigglyLine = ({ className = "", style }: DoodleProps) => (
  <svg className={className} style={style} width="120" height="12" viewBox="0 0 120 12" fill="none">
    <path d="M2 6c4-4 8 4 12 0s8 4 12 0 8 4 12 0 8 4 12 0 8 4 12 0 8 4 12 0 8 4 12 0 8 4 12 0 8 4 12 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const DoodleStar = ({ className = "", size = 28, style }: DoodleProps) => (
  <svg className={className} style={style} width={size} height={size} viewBox="0 0 28 28" fill="none">
    <path d="M14 2l3.5 8.5L26 12l-6.5 5.5L21 26l-7-4.5L7 26l1.5-8.5L2 12l8.5-1.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DoodleArrow = ({ className = "", style }: DoodleProps) => (
  <svg className={className} style={style} width="60" height="40" viewBox="0 0 60 40" fill="none">
    <path d="M4 30c10-5 20-15 30-18s18-1 22 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M50 10l6 7-8 2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DoodleCircle = ({ className = "", size = 32, style }: DoodleProps) => (
  <svg className={className} style={style} width={size} height={size} viewBox="0 0 32 32" fill="none">
    <ellipse cx="16" cy="16" rx="13" ry="12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-5 16 16)" />
  </svg>
);

const DoodleSpiral = ({ className = "", style }: DoodleProps) => (
  <svg className={className} style={style} width="36" height="36" viewBox="0 0 36 36" fill="none">
    <path d="M18 18c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5-2 5-5 5-7-2.5-7-6 3-8.5 7.5-8.5 10.5 3.5 10.5 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const DoodleZigzag = ({ className = "", style }: DoodleProps) => (
  <svg className={className} style={style} width="80" height="16" viewBox="0 0 80 16" fill="none">
    <path d="M2 14L10 2l8 12 8-12 8 12 8-12 8 12 8-12 8 12 8-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DoodleCross = ({ className = "", size = 20, style }: DoodleProps) => (
  <svg className={className} style={style} width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const DoodleHeart = ({ className = "", size = 24, style }: DoodleProps) => (
  <svg className={className} style={style} width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 21s-8-5.5-8-11a4.5 4.5 0 019 0 4.5 4.5 0 019 0c0 5.5-8 11-8 11z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export {
  SquigglyLine,
  DoodleStar,
  DoodleArrow,
  DoodleCircle,
  DoodleSpiral,
  DoodleZigzag,
  DoodleCross,
  DoodleHeart,
};
