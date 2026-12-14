import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2B8C6]/35 via-[#F5D76E]/25 to-[#9BCBF0]/35 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-zinc-700 shadow-sm">
          <Sparkles className="h-5 w-5" />
        </div>
        {fallbackTitle && (
          <span className="max-w-[16ch] text-xs font-semibold leading-snug text-zinc-800">
            {fallbackTitle}
          </span>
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
};
