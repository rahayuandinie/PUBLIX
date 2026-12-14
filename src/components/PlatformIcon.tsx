import React, { useId } from 'react';
import { PLATFORMS } from '../config/platforms';
import { PlatformId } from '../types/publix';

interface PlatformIconProps {
  platform: PlatformId;
  size?: number;
  variant?: 'brand' | 'badge' | 'monochrome';
  className?: string;
}

export const PlatformIcon: React.FC<PlatformIconProps> = ({
  platform,
  size = 20,
  variant = 'brand',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const config = PLATFORMS[platform];

  const renderSvg = (iconSize: number, monochromeWhite = false) => {
    switch (platform) {
      case 'instagram': {
        const gradId = `ig-grad-${uid}`;
        return (
          <svg
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="none"
            aria-label={config.name}
            role="img"
            className={className}
          >
            {!monochromeWhite && (
              <defs>
                <linearGradient id={gradId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F58529" />
                  <stop offset="35%" stopColor="#DD2A7B" />
                  <stop offset="70%" stopColor="#8134AF" />
                  <stop offset="100%" stopColor="#515BD4" />
                </linearGradient>
              </defs>
            )}
            <rect
              x="2.5"
              y="2.5"
              width="19"
              height="19"
              rx="5.5"
              stroke={monochromeWhite ? '#FFFFFF' : `url(#${gradId})`}
              strokeWidth="2.2"
            />
            <circle
              cx="12"
              cy="12"
              r="4.2"
              stroke={monochromeWhite ? '#FFFFFF' : `url(#${gradId})`}
              strokeWidth="2.1"
            />
            <circle
              cx="17.5"
              cy="6.5"
              r="1.3"
              fill={monochromeWhite ? '#FFFFFF' : '#DD2A7B'}
            />
          </svg>
        );
      }

      case 'tiktok': {
        return (
          <svg
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="none"
            aria-label={config.name}
            role="img"
            className={className}
          >
            {!monochromeWhite && (
              <>
                <path
                  d="M14.8 3.5c.6 1.9 2.1 3.3 4 3.6v2.7c-1.5-.1-2.9-.6-4-1.4v6.3a5.1 5.1 0 1 1-4.4-5.1v2.8a2.4 2.4 0 1 0 1.7 2.3V3.5h2.7Z"
                  transform="translate(-0.9 -0.6)"
                  fill="#25F4EE"
                />
                <path
                  d="M14.8 3.5c.6 1.9 2.1 3.3 4 3.6v2.7c-1.5-.1-2.9-.6-4-1.4v6.3a5.1 5.1 0 1 1-4.4-5.1v2.8a2.4 2.4 0 1 0 1.7 2.3V3.5h2.7Z"
                  transform="translate(0.9 0.6)"
                  fill="#FE2C55"
                />
              </>
            )}
            <path
              d="M14.8 3.5c.6 1.9 2.1 3.3 4 3.6v2.7c-1.5-.1-2.9-.6-4-1.4v6.3a5.1 5.1 0 1 1-4.4-5.1v2.8a2.4 2.4 0 1 0 1.7 2.3V3.5h2.7Z"
              fill={monochromeWhite ? '#FFFFFF' : '#09090B'}
            />
          </svg>
        );
      }

      case 'facebook': {
        return (
          <svg
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="none"
            aria-label={config.name}
            role="img"
            className={className}
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              fill={monochromeWhite ? 'rgba(255,255,255,0.2)' : '#1877F2'}
            />
            <path
              d="M13.5 19.8v-6.9h2.3l.35-2.7H13.5V8.5c0-.78.22-1.31 1.34-1.31h1.43V4.77c-.25-.03-1.1-.11-2.08-.11-2.06 0-3.47 1.26-3.47 3.56v1.98H8.4v2.7h2.32v6.9h2.78Z"
              fill="#FFFFFF"
            />
          </svg>
        );
      }

      case 'x': {
        return (
          <svg
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="none"
            aria-label={config.name}
            role="img"
            className={className}
          >
            <path
              d="M17.9 3.5h2.9l-6.3 7.2 7.4 9.8h-5.8l-4.5-6-5.2 6H3.5l6.7-7.7L3.1 3.5h6l4.1 5.4 4.7-5.4Zm-1 15.3h1.6L8.2 5.1H6.5l10.4 13.7Z"
              fill={monochromeWhite ? '#FFFFFF' : '#000000'}
            />
          </svg>
        );
      }

      case 'linkedin': {
        return (
          <svg
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="none"
            aria-label={config.name}
            role="img"
            className={className}
          >
            <rect
              x="2.5"
              y="2.5"
              width="19"
              height="19"
              rx="4.2"
              fill={monochromeWhite ? 'rgba(255,255,255,0.2)' : '#0A66C2'}
            />
            <circle cx="7.6" cy="8.1" r="1.3" fill="#FFFFFF" />
            <rect x="6.5" y="10.5" width="2.2" height="7" rx="0.4" fill="#FFFFFF" />
            <path
              d="M11 10.5h2.1v1c.4-.7 1.3-1.2 2.4-1.2 2.1 0 3 1.3 3 3.4v3.8h-2.2v-3.4c0-1.1-.4-1.8-1.4-1.8-.9 0-1.6.6-1.6 1.8v3.4H11v-7Z"
              fill="#FFFFFF"
            />
          </svg>
        );
      }

      case 'youtube': {
        return (
          <svg
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="none"
            aria-label={config.name}
            role="img"
            className={className}
          >
            <rect
              x="2"
              y="4.8"
              width="20"
              height="14.4"
              rx="4.2"
              fill={monochromeWhite ? 'rgba(255,255,255,0.2)' : '#FF0000'}
            />
            <path d="M10 9.1 15.8 12 10 14.9V9.1Z" fill="#FFFFFF" />
          </svg>
        );
      }
    }
  };

  if (variant === 'badge') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg border border-zinc-200/80 bg-white shadow-xs ${className}`}
        style={{ width: size + 10, height: size + 10 }}
        title={config.name}
        aria-label={config.name}
      >
        {renderSvg(size, false)}
      </span>
    );
  }

  return renderSvg(size, variant === 'monochrome');
};
