import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  accentHex?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  accentHex = '#5B3CE6',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEE9FD] via-[#F4F1FC] to-[#E0F2FE] text-[#514A6B] ${className}`}
      >
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm"
          style={{ color: accentHex }}
        >
          <Layers className="h-6 w-6" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <span className="mt-3 text-sm font-medium text-[#1B1633]">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
