import React, { useMemo, useRef } from 'react';
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

const STATEMENT_TEXT =
  'PUBLIX adalah tempat semua ide konten jadi nyata. Dari brainstorming, bikin caption, atur jadwal, sampai tayang di semua platform. Nggak ada lagi catatan berantakan dan chat yang tenggelam. Satu ruang kreatif untuk bikin konten yang bikin audiens jatuh cinta dan penuh impact.';

const HIGHLIGHT_COLORS: Record<string, string> = {
  ide: '#F5D76E',
  caption: '#F2B8C6',
  jadwal: '#9BCBF0',
  platform: '#A7B77B',
};

function cleanToken(word: string): string {
  return word.toLowerCase().replace(/[.,!?—]/g, '');
}

interface RevealWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isImpact: boolean;
  highlightBg?: string;
}

const RevealWord: React.FC<RevealWordProps> = ({
  word,
  index,
  total,
  progress,
  isImpact,
  highlightBg,
}) => {
  // Final word ("impact.") stays faint until the very end of scroll
  const start = isImpact ? 0.86 : (index / total) * 0.84;
  const end = isImpact ? 0.98 : Math.min(start + 0.12, 0.94);

  const opacity = useTransform(progress, [start, end], [isImpact ? 0.12 : 0.16, 1]);
  const highlightOpacity = useTransform(progress, [start + 0.02, end], [0, 1]);

  if (isImpact) {
    return (
      <span className="relative mr-[0.26em] inline-block">
        <motion.span
          aria-hidden="true"
          style={{ opacity: highlightOpacity }}
          className="absolute -inset-x-2 inset-y-0.5 -rotate-1 rounded-xl bg-gradient-to-r from-[#F2B8C6] via-[#F5D76E] to-[#9BCBF0]"
        />
        <motion.span
          style={{ opacity }}
          className="relative z-10 font-extrabold text-zinc-950"
        >
          {word}
        </motion.span>
      </span>
    );
  }

  return (
    <span className="relative mr-[0.26em] inline-block">
      {highlightBg && (
        <motion.span
          aria-hidden="true"
          style={{ opacity: highlightOpacity, backgroundColor: highlightBg }}
          className="absolute -inset-x-1.5 bottom-0.5 top-1 -rotate-1 rounded-lg"
        />
      )}
      <motion.span style={{ opacity }} className="relative z-10 text-zinc-950">
        {word}
      </motion.span>
    </span>
  );
};

export const ScrollRevealStatement: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const words = useMemo(() => STATEMENT_TEXT.split(' '), []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.72', 'end 0.88'],
  });

  if (shouldReduceMotion) {
    return (
      <section className="bg-[#FAF9F7] py-20 sm:py-28">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <p
            className="font-display font-extrabold tracking-tight text-zinc-950 leading-[1.22]"
            style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)' }}
          >
            {words.map((word, idx) => {
              const cleaned = cleanToken(word);
              const isImpact = idx === words.length - 1;
              const bg = HIGHLIGHT_COLORS[cleaned];
              if (isImpact) {
                return (
                  <span
                    key={idx}
                    className="mr-[0.26em] inline-block rounded-xl bg-gradient-to-r from-[#F2B8C6] via-[#F5D76E] to-[#9BCBF0] px-2 text-zinc-950"
                  >
                    {word}
                  </span>
                );
              }
              return (
                <span
                  key={idx}
                  className="mr-[0.26em] inline-block rounded-lg px-1"
                  style={bg ? { backgroundColor: bg } : undefined}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Tentang PUBLIX"
      className="relative min-h-[175vh] bg-[#FAF9F7] py-12"
    >
      <div className="sticky top-16 flex min-h-[78vh] items-center">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
          <p className="mb-4 text-xs font-bold tracking-wide text-zinc-500">
            KENAPA PUBLIX ADA
          </p>
          <p
            className="font-display font-extrabold tracking-tight leading-[1.24]"
            style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)' }}
          >
            {words.map((word, idx) => {
              const cleaned = cleanToken(word);
              const isImpact = idx === words.length - 1;
              const highlightBg = HIGHLIGHT_COLORS[cleaned];
              return (
                <RevealWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={words.length}
                  progress={scrollYProgress}
                  isImpact={isImpact}
                  highlightBg={highlightBg}
                />
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
};
