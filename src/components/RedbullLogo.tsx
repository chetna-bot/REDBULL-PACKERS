import React from 'react';

interface RedbullLogoProps {
  variant?: 'dark' | 'light';
  showDivision?: boolean;
  size?: 'sm' | 'md';
}

export const RedbullLogoMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="48" height="48" rx="10" fill="#0B162C" />
    <path
      d="M8 15C11.5 11.5 16.5 10.5 20.5 13.5L24 16L27.5 13.5C31.5 10.5 36.5 11.5 40 15C38.5 17 36.5 18 34 18L36.5 25.5L29 33L24 38L19 33L11.5 25.5L14 18C11.5 18 9.5 17 8 15Z"
      fill="#D91E2A"
    />
    <path
      d="M17.5 22L24 28.5L30.5 22"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.5 14.5L24 18.5L28.5 14.5"
      stroke="#F59E0B"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const RedbullBrandLockup: React.FC<RedbullLogoProps> = ({
  variant = 'dark',
  showDivision = false,
  size = 'md',
}) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0B162C]';
  const subColor = variant === 'light' ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className="inline-flex items-center gap-3">
      <RedbullLogoMark className={size === 'sm' ? 'w-8 h-8 shrink-0' : 'w-10 h-10 shrink-0'} />
      <div className="leading-tight">
        <div
          className={`font-display font-bold tracking-tight ${
            size === 'sm' ? 'text-base' : 'text-lg'
          } ${titleColor}`}
        >
          Redbull Packers <span className="text-[#D91E2A]">&amp; Movers</span>
        </div>
        {showDivision && (
          <div className={`text-xs font-medium ${subColor}`}>
            Thebb Relocators Elite Logistics
          </div>
        )}
      </div>
    </div>
  );
};
