interface BrandMarkProps {
  onClick?: () => void;
  className?: string;
}

export function BrandMark({ onClick, className = '' }: BrandMarkProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="24" height="24" rx="7" fill="#5B3CE6" />
        <circle cx="11.5" cy="14" r="4.5" stroke="#FFFFFF" strokeWidth="2.1" />
        <circle cx="16.8" cy="14" r="4.5" stroke="#7DD3FC" strokeWidth="2.1" />
        <circle cx="14.15" cy="14" r="1.75" fill="#FF7E6B" />
      </svg>
      <span className="font-display text-[19px] font-bold tracking-tight text-[#1B1633]">
        LifeConnect
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center cursor-pointer whitespace-nowrap shrink-0 rounded-md"
        aria-label="LifeConnect home"
      >
        {content}
      </button>
    );
  }

  return content;
}
