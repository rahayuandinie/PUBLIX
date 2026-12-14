import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

/* -------------------------------------------------------------------------- */
/* 1. PUBLIX MASCOT (Cute rounded chat-bubble character with cursor eyes)      */
/* -------------------------------------------------------------------------- */
interface PublixMascotProps {
  size?: number;
  excited?: boolean;
  mood?: 'happy' | 'thinking' | 'empty';
  className?: string;
}

export const PublixMascot: React.FC<PublixMascotProps> = ({
  size = 64,
  excited = false,
  mood = 'happy',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 4.5;
      const ny = (e.clientY / window.innerHeight - 0.5) * 3.5;
      setPupilOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 160);
    }, 3800);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const blinkNow = isBlinking || excited;

  return (
    <motion.div
      className={`inline-flex select-none items-center justify-center ${className}`}
      animate={
        shouldReduceMotion
          ? undefined
          : excited
            ? { y: [0, -6, 0], rotate: [-3, 4, -2, 0] }
            : { y: [0, -3, 0] }
      }
      transition={{
        duration: excited ? 0.55 : 3.2,
        repeat: excited ? 1 : Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft shadow */}
        <ellipse cx="40" cy="72" rx="22" ry="4.5" fill="rgba(24,24,27,0.08)" />

        {/* Little antenna sparkle */}
        <path
          d="M40 8v7"
          stroke="#18181B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="40" cy="7" r="3.5" fill="#F2B8C6" stroke="#18181B" strokeWidth="2" />

        {/* Chat-bubble / pillow body */}
        <path
          d="M14 38C14 23 25 15 40 15C55 15 66 23 66 38C66 53 55 61 40 61C34.5 61 29.8 59.8 25.5 57.8L16 63L19.5 53.5C16 49.5 14 44.2 14 38Z"
          fill="#F5D76E"
          stroke="#18181B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Little waving hand when excited or happy */}
        <motion.g
          animate={
            shouldReduceMotion
              ? undefined
              : excited
                ? { rotate: [0, -18, 16, -14, 0] }
                : undefined
          }
          transition={{ duration: 0.55 }}
          style={{ transformOrigin: '64px 44px' }}
        >
          <circle cx="67" cy="40" r="5" fill="#9BCBF0" stroke="#18181B" strokeWidth="2.2" />
        </motion.g>

        {/* Rosy cheeks */}
        <ellipse cx="26.5" cy="43.5" rx="4.2" ry="2.6" fill="#F2B8C6" />
        <ellipse cx="53.5" cy="43.5" rx="4.2" ry="2.6" fill="#F2B8C6" />

        {/* Eyes */}
        {blinkNow ? (
          <>
            <path
              d="M28 36c1.5-2.2 4.5-2.2 6 0"
              stroke="#18181B"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M46 36c1.5-2.2 4.5-2.2 6 0"
              stroke="#18181B"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="31" cy="36" r="4.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
            <circle
              cx={31 + pupilOffset.x * 0.45}
              cy={36 + pupilOffset.y * 0.45}
              r="2.1"
              fill="#18181B"
            />
            <circle cx="49" cy="36" r="4.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.8" />
            <circle
              cx={49 + pupilOffset.x * 0.45}
              cy={36 + pupilOffset.y * 0.45}
              r="2.1"
              fill="#18181B"
            />
          </>
        )}

        {/* Mouth by mood */}
        {mood === 'thinking' ? (
          <circle cx="40" cy="46" r="2.6" fill="#18181B" />
        ) : mood === 'empty' ? (
          <path
            d="M36 46c2-1.5 6-1.5 8 0"
            stroke="#18181B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M34.5 44.5c2 3 9 3 11 0"
            stroke="#18181B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}
      </svg>
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. CUTE STICKERS (Peel effect + hover bounce/wiggle)                        */
/* -------------------------------------------------------------------------- */
export type StickerKind =
  | 'star'
  | 'heart'
  | 'sparkle'
  | 'bolt'
  | 'cloud'
  | 'smiley'
  | 'squiggle';

interface CuteStickerProps {
  kind: StickerKind;
  color?: string;
  size?: number;
  rotate?: number;
  className?: string;
}

export const CuteSticker: React.FC<CuteStickerProps> = ({
  kind,
  color = '#F2B8C6',
  size = 44,
  rotate = -6,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ rotate }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : { scale: 1.14, rotate: rotate + 9, y: -3 }
      }
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={`inline-flex select-none items-center justify-center drop-shadow-sm ${className}`}
      aria-hidden="true"
    >
      {kind === 'star' && (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path
            d="M24 4l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L24 32.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8L24 4Z"
            fill={color}
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {kind === 'heart' && (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path
            d="M24 41s-15-9.4-15-20.2C9 14.8 13.7 10 19.3 10c3.1 0 5.9 1.6 7.7 4-1.8-2.4 1-4 4.1-4C36.7 10 41 14.8 41 20.8 41 31.6 24 41 24 41Z"
            fill={color}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {kind === 'sparkle' && (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path
            d="M24 5c1.6 10.6 7.4 16.4 18 18-10.6 1.6-16.4 7.4-18 18-1.6-10.6-7.4-16.4-18-18 10.6-1.6 16.4-7.4 18-18Z"
            fill={color}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {kind === 'bolt' && (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path
            d="M27 5L11 26h11l-3 17 18-22H26l1-16Z"
            fill={color}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {kind === 'cloud' && (
        <svg width={size} height={size} viewBox="0 0 56 40" fill="none">
          <path
            d="M16 33h24a9 9 0 0 0 1.4-17.9A12 12 0 0 0 18.2 12a9.5 9.5 0 0 0-2.2 21Z"
            fill={color}
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {kind === 'smiley' && (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="19" fill={color} stroke="#FFFFFF" strokeWidth="3.5" />
          <circle cx="18" cy="20" r="2.2" fill="#18181B" />
          <circle cx="30" cy="20" r="2.2" fill="#18181B" />
          <path
            d="M17 27.5c2 3.5 12 3.5 14 0"
            stroke="#18181B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
      {kind === 'squiggle' && (
        <svg width={size * 1.4} height={size * 0.7} viewBox="0 0 72 28" fill="none">
          <path
            d="M4 18c8-12 16-12 22 0s14 12 20 0 14-12 22 0"
            stroke={color}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </motion.div>
  );
};

interface StickerBadgeProps {
  text: string;
  bg: string;
  rotate?: number;
  className?: string;
}

export const StickerBadge: React.FC<StickerBadgeProps> = ({
  text,
  bg,
  rotate = -4,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.span
      initial={{ rotate }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : { scale: 1.08, rotate: rotate + 5, y: -2 }
      }
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      className={`inline-block select-none rounded-full border-2 border-white px-3 py-1 text-[11px] font-extrabold tracking-tight text-zinc-950 shadow-md ${className}`}
      style={{ backgroundColor: bg }}
    >
      {text}
    </motion.span>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. SECTION WAVE DIVIDER                                                     */
/* -------------------------------------------------------------------------- */
interface WaveDividerProps {
  fill?: string;
  flip?: boolean;
  className?: string;
}

export const WaveDivider: React.FC<WaveDividerProps> = ({
  fill = '#FAF9F7',
  flip = false,
  className = '',
}) => {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="block h-9 w-full sm:h-14"
      >
        <path
          d="M0,36 C180,72 360,0 540,36 C720,72 900,0 1080,36 C1260,72 1350,24 1440,36 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. OPTIONAL PASTEL CURSOR (Desktop non-touch only)                         */
/* -------------------------------------------------------------------------- */
export const PastelCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [overInteractive, setOverInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('button, a, [role="button"], input, select, textarea')
      );
      setOverInteractive(interactive);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [shouldReduceMotion, cursorX, cursorY]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          scale: overInteractive ? 1.85 : 1,
          backgroundColor: overInteractive
            ? 'rgba(245, 215, 110, 0.36)'
            : 'rgba(242, 184, 198, 0.34)',
        }}
        transition={{ duration: 0.16 }}
        className="h-5 w-5 rounded-full border border-zinc-900/15"
      />
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. LIGHTWEIGHT CONFETTI BURST                                               */
/* -------------------------------------------------------------------------- */
const CONFETTI_PIECES = [
  { x: -110, y: -95, r: -45, color: '#F2B8C6' },
  { x: -75, y: -120, r: 30, color: '#F5D76E' },
  { x: -35, y: -110, r: -25, color: '#9BCBF0' },
  { x: 10, y: -125, r: 55, color: '#A7B77B' },
  { x: 55, y: -110, r: -35, color: '#CFAE8D' },
  { x: 95, y: -95, r: 40, color: '#F2B8C6' },
  { x: 120, y: -55, r: 70, color: '#F5D76E' },
  { x: -120, y: -50, r: -65, color: '#9BCBF0' },
  { x: -55, y: 65, r: 45, color: '#A7B77B' },
  { x: 60, y: 60, r: -40, color: '#F5D76E' },
];

export const ConfettiBurst: React.FC<{ active: boolean }> = ({ active }) => {
  const shouldReduceMotion = useReducedMotion();
  if (!active || shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
          animate={{
            opacity: [1, 1, 0],
            x: piece.x,
            y: piece.y,
            scale: [0.6, 1.15, 0.8],
            rotate: piece.r,
          }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute h-2.5 w-2.5 rounded-sm"
          style={{ backgroundColor: piece.color }}
        />
      ))}
    </div>
  );
};
