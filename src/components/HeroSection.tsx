import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  FolderOpen,
  Lightbulb,
  Mail,
  Play,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { PLATFORMS, PLATFORM_ORDER } from '../config/platforms';
import {
  AppSection,
  PlatformId,
  ScheduledPost,
  UserAccount,
} from '../types/publix';
import {
  ConfettiBurst,
  CuteSticker,
  PublixMascot,
  StickerBadge,
  WaveDivider,
} from './CuteElements';
import { PlatformIcon } from './PlatformIcon';
import { PlatformPreview } from './PlatformPreview';
import { ScrollRevealStatement } from './ScrollRevealStatement';

interface HeroSectionProps {
  currentUser: UserAccount | null;
  scheduledPosts: ScheduledPost[];
  ideasCount: number;
  onStartCreating: () => void;
  onExploreWorkspace: () => void;
  onJumpToSection: (section: AppSection) => void;
}

const MARQUEE_PASTELS: Record<PlatformId, string> = {
  instagram: '#FCE7F3',
  tiktok: '#E0F2FE',
  facebook: '#DBEAFE',
  x: '#FEF3C7',
  linkedin: '#E0F2FE',
  youtube: '#FFE4E6',
};

const BENTO_FEATURES: Array<{
  title: string;
  kicker: string;
  desc: string;
  bg: string;
  border: string;
  span: string;
  badgeText: string;
  badgeBg: string;
  target: AppSection;
  icon: React.ReactNode;
  miniTag: string;
}> = [
  {
    title: 'IDEA POP',
    kicker: 'Brainstorming Kilat',
    desc: 'Tuangkan tema, tujuan, dan audiens. Sistem langsung merangkai kartu ide lengkap dengan hook pembuka dan format unik per platform.',
    bg: 'bg-[#F5D76E]/28',
    border: 'border-[#F5D76E]/75',
    span: 'lg:col-span-7',
    badgeText: 'Smart Brief',
    badgeBg: '#F5D76E',
    target: 'idea-pop',
    icon: <Lightbulb className="h-6 w-6 text-zinc-950" />,
    miniTag: '4 Kartu Ide · Sekali Klik',
  },
  {
    title: 'MAGIC STUDIO',
    kicker: 'Tulis & Live Preview',
    desc: 'Susun caption, headline, CTA, dan media sambil memantau tampilan seluler Instagram, TikTok, Facebook, X, LinkedIn, dan YouTube.',
    bg: 'bg-[#F2B8C6]/30',
    border: 'border-[#F2B8C6]/75',
    span: 'lg:col-span-5',
    badgeText: 'New!',
    badgeBg: '#F2B8C6',
    target: 'magic-studio',
    icon: <Wand2 className="h-6 w-6 text-zinc-950" />,
    miniTag: 'Cek 280 Karakter X Otomatis',
  },
  {
    title: 'POST & PLAN',
    kicker: 'Kalender & Approval',
    desc: 'Atur jadwal bulanan dengan preview gambar per tanggal, geser jadwal bebas, dan pantau approval beserta kotak revisi tim.',
    bg: 'bg-[#9BCBF0]/30',
    border: 'border-[#9BCBF0]/75',
    span: 'lg:col-span-5',
    badgeText: 'Smart Grid',
    badgeBg: '#9BCBF0',
    target: 'post-plan',
    icon: <Calendar className="h-6 w-6 text-zinc-950" />,
    miniTag: 'Multi-Platform + Kotak Revisi',
  },
  {
    title: 'MY CREATIVE BOX',
    kicker: 'Perpustakaan Karya',
    desc: 'Simpan poster, foto, video, Reels, Shorts, dan carousel dalam galeri visual yang rapi—siap diputar, disalin, atau dijadwalkan ulang.',
    bg: 'bg-[#A7B77B]/28',
    border: 'border-[#A7B77B]/75',
    span: 'lg:col-span-7',
    badgeText: 'Made with love',
    badgeBg: '#A7B77B',
    target: 'creative-box',
    icon: <FolderOpen className="h-6 w-6 text-zinc-950" />,
    miniTag: 'Preview Seluler + Putar Video',
  },
];

const HOW_IT_WORKS_STEPS: Array<{
  num: string;
  title: string;
  desc: string;
  stickerBg: string;
  rotate: number;
  target: AppSection;
}> = [
  {
    num: '01',
    title: 'Pop an idea',
    desc: 'Pilih tema, target audiens, dan platform tujuan di IDEA POP untuk menangkap percikan ide terbaikmu.',
    stickerBg: '#F5D76E',
    rotate: -5,
    target: 'idea-pop',
  },
  {
    num: '02',
    title: 'Create the magic',
    desc: 'Kembangkan ide di MAGIC STUDIO lengkap dengan caption, media, dan preview seluler di 6 media sosial.',
    stickerBg: '#F2B8C6',
    rotate: 4,
    target: 'magic-studio',
  },
  {
    num: '03',
    title: 'Post & plan',
    desc: 'Jadwalkan di kalender POST & PLAN, kelola approval & kotak revisi tim, lalu arsipkan di MY CREATIVE BOX.',
    stickerBg: '#9BCBF0',
    rotate: -3,
    target: 'post-plan',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentUser,
  scheduledPosts,
  ideasCount,
  onStartCreating,
  onExploreWorkspace,
  onJumpToSection,
}) => {
  const [featuredPlatform, setFeaturedPlatform] = useState<PlatformId>('instagram');
  const [heroCtaHovered, setHeroCtaHovered] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const decorX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const decorY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const cardOffsetX = useTransform(smoothX, [-1, 1], [6, -6]);
  const cardOffsetY = useTransform(smoothY, [-1, 1], [6, -6]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleClosingStart = () => {
    if (shouldReduceMotion) {
      onStartCreating();
      return;
    }
    setConfettiActive(true);
    window.setTimeout(() => {
      setConfettiActive(false);
      onStartCreating();
    }, 480);
  };

  const headlineWords = ['Your', 'Ideas', 'Deserve', 'the', 'Spotlight!'];
  const activeUserPost = currentUser
    ? scheduledPosts.find((p) => p.platforms.includes(featuredPlatform)) ||
      scheduledPosts[0] ||
      null
    : null;
  const isPlainEmpty = !currentUser || !activeUserPost;

  return (
    <div className="overflow-x-clip">
      {/* ================================================================== */}
      {/* 1. HERO SECTION                                                    */}
      {/* ================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="publix-hero-gradient relative pt-8 pb-20 sm:pt-12 sm:pb-24"
      >
        {/* Mouse Parallax Decorative Cute Stickers (Hidden/Reduced on small mobile) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: bgParallaxY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { x: decorX, y: decorY }}
            className="absolute top-10 right-[6%] hidden sm:block"
          >
            <CuteSticker kind="star" color="#F5D76E" size={46} rotate={12} />
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: cardOffsetX, y: decorY }}
            className="absolute bottom-24 left-[3%] hidden md:block"
          >
            <CuteSticker kind="cloud" color="#9BCBF0" size={56} rotate={-6} />
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: decorX, y: cardOffsetY }}
            className="absolute top-[48%] left-[44%] hidden lg:block"
          >
            <CuteSticker kind="sparkle" color="#F2B8C6" size={38} rotate={-10} />
          </motion.div>
        </motion.div>

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Mascot, Headline with Stabilo Highlight, Pill CTAs & Floating Motto Cards */}
            <div className="lg:col-span-6">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <PublixMascot size={56} excited={heroCtaHovered} mood="happy" />
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-extrabold text-zinc-900">PUBLIX</span>
                  <StickerBadge text="Smart Planner" bg="#F5D76E" rotate={-3} />
                  <StickerBadge text="New!" bg="#F2B8C6" rotate={4} />
                </div>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-zinc-950 leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.5vw, 3.9rem)',
                  textWrap: 'balance',
                }}
              >
                {headlineWords.map((word, index) => {
                  const isSpotlight = word === 'Spotlight!';
                  return (
                    <motion.span
                      key={`${word}-${index}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.42,
                        delay: shouldReduceMotion ? 0 : 0.06 * index,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="relative mr-[0.26em] inline-block"
                    >
                      {isSpotlight && (
                        <motion.span
                          aria-hidden="true"
                          initial={shouldReduceMotion ? false : { scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: 0.55,
                            delay: 0.38,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute -inset-x-1.5 bottom-1 top-2 -rotate-1 rounded-xl bg-[#F5D76E]"
                        />
                      )}
                      <span className="relative z-10">{word}</span>
                    </motion.span>
                  );
                })}
              </h1>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg"
              >
                Plan, create, collaborate, and bring your content to life — all in one creative space.
              </motion.p>

              {/* Pill CTA Buttons with Layered Shadow & Corner Sparkles */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.33 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.button
                  type="button"
                  onClick={onStartCreating}
                  onMouseEnter={() => setHeroCtaHovered(true)}
                  onMouseLeave={() => setHeroCtaHovered(false)}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -3, rotate: [-0.5, 1, -0.5, 0] }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="group relative inline-flex items-center gap-2.5 rounded-full bg-zinc-950 px-7 py-4 text-sm font-extrabold text-white shadow-[0_6px_0_0_#F2B8C6,0_14px_26px_-6px_rgba(24,24,27,0.28)] transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 whitespace-nowrap"
                >
                  <span>Start Creating</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  <Sparkles
                    className={`pointer-events-none absolute -top-2 -right-1.5 h-5 w-5 text-[#F5D76E] transition-all duration-200 ${
                      heroCtaHovered ? 'scale-110 opacity-100 rotate-12' : 'scale-50 opacity-0'
                    }`}
                  />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onExploreWorkspace}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-900/15 bg-white px-6 py-3.5 text-sm font-extrabold text-zinc-900 shadow-[0_4px_0_0_#E4E4E7] transition-colors hover:border-zinc-900/35 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 whitespace-nowrap"
                >
                  <Play className="h-3.5 w-3.5 fill-zinc-900" />
                  <span>Explore Workspace</span>
                </motion.button>
              </motion.div>

              {/* Floating Tilted Creative Cards (Plain before login / reflects real user state after login) */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onJumpToSection('idea-pop')}
                  style={shouldReduceMotion ? undefined : { transform: 'rotate(-1.8deg)' }}
                  className="flex items-center gap-3 rounded-2xl border border-[#F2B8C6]/80 bg-[#F2B8C6]/30 p-3.5 text-left transition-transform duration-150 hover:rotate-0 hover:-translate-y-0.5 publix-shadow"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-zinc-900 shadow-xs">
                    <Lightbulb className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-zinc-950">
                      {currentUser && ideasCount > 0
                        ? `Ide Konten · ${ideasCount} Tersedia`
                        : 'Ide Konten · Masih Kosong'}
                    </p>
                    <p className="text-[11px] font-medium text-zinc-700">
                      {currentUser
                        ? 'Kelola ide konten di IDEA POP'
                        : 'Masuk akun untuk mulai mencatat ide'}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onJumpToSection('post-plan')}
                  style={shouldReduceMotion ? undefined : { transform: 'rotate(1.8deg)' }}
                  className="flex items-center gap-3 rounded-2xl border border-[#A7B77B]/80 bg-[#A7B77B]/30 p-3.5 text-left transition-transform duration-150 hover:rotate-0 hover:-translate-y-0.5 publix-shadow"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-zinc-900 shadow-xs">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-zinc-950">
                      {currentUser && scheduledPosts.length > 0
                        ? `Jadwal · ${scheduledPosts.length} Agenda`
                        : 'Jadwal · Belum Ada Jadwal'}
                    </p>
                    <p className="text-[11px] font-medium text-zinc-700">
                      {currentUser
                        ? 'Atur jadwal & approval di POST & PLAN'
                        : 'Kalender konten masih polos & bersih'}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Plain Cellular Preview (reflects real user schedule only after login) */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[540px] py-2">
                <div
                  style={shouldReduceMotion ? undefined : { transform: 'rotate(2deg)' }}
                  className="mb-4 ml-auto hidden w-fit items-center gap-2.5 rounded-2xl border border-zinc-200/90 bg-white px-3.5 py-2.5 publix-shadow sm:flex"
                >
                  <PlatformIcon platform={featuredPlatform} size={16} />
                  <span className="text-xs font-semibold text-zinc-800">
                    {activeUserPost
                      ? `${activeUserPost.title} · ${activeUserPost.date}`
                      : `Preview ${PLATFORMS[featuredPlatform].shortName} · Belum ada konten`}
                  </span>
                  <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-bold text-zinc-700">
                    {activeUserPost ? activeUserPost.status : 'Kosong'}
                  </span>
                </div>

                {/* Primary Interactive Preview Card */}
                <div className="relative z-10 flex justify-center">
                  <div className="flex w-full justify-center">
                    <PlatformPreview
                      platform={featuredPlatform}
                      format={
                        activeUserPost && activeUserPost.platforms.includes(featuredPlatform)
                          ? activeUserPost.format
                          : PLATFORMS[featuredPlatform].defaultFormat
                      }
                      headline={activeUserPost?.headline || activeUserPost?.title || ''}
                      caption={activeUserPost?.caption || ''}
                      cta={activeUserPost?.cta || ''}
                      hashtags={activeUserPost?.hashtags || []}
                      mediaUrl={activeUserPost?.thumbnail || ''}
                      mediaType={activeUserPost?.mediaType || 'image'}
                      carouselSlides={activeUserPost?.carouselSlides}
                      viewsLabel={activeUserPost ? 'Siap tayang' : '0 views'}
                      playable
                      mobileFrame
                      plainEmpty={isPlainEmpty}
                      authorName={currentUser?.name}
                      authorHandle={currentUser?.handle}
                      authorColor={currentUser?.avatarColor}
                    />
                  </div>
                </div>

                {/* Quick Platform Selector Bar under Hero Card */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  {PLATFORM_ORDER.map((pid) => {
                    const active = featuredPlatform === pid;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => setFeaturedPlatform(pid)}
                        aria-label={`Lihat preview ${PLATFORMS[pid].name}`}
                        aria-pressed={active}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all duration-150 ${
                          active
                            ? 'border-zinc-950 bg-[#F5D76E]/55 text-zinc-950 shadow-xs'
                            : 'border-zinc-200/90 bg-white text-zinc-700 hover:border-zinc-400'
                        }`}
                      >
                        <PlatformIcon platform={pid} size={15} />
                        <span>{PLATFORMS[pid].shortName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider fill="#FFFFFF" className="absolute right-0 bottom-0 left-0" />
      </section>

      {/* ================================================================== */}
      {/* 2. LOGO MARQUEE (2 Opposite Infinite Rows in Pastel Pills)         */}
      {/* ================================================================== */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6">
          <p className="font-display text-sm font-extrabold tracking-tight text-zinc-800 sm:text-base">
            Publish everywhere, from one place.
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Arahkan kursor untuk berhenti sejenak atau klik platform untuk preview
          </p>
        </div>

        <div className="publix-marquee-group publix-marquee-mask mx-auto mt-7 max-w-[1360px] space-y-3.5 overflow-hidden py-2">
          {/* Row 1: Moving Left */}
          <div
            className={`flex w-max gap-3.5 ${
              shouldReduceMotion
                ? 'mx-auto flex-wrap justify-center px-4'
                : 'publix-marquee-track-left'
            }`}
          >
            {(shouldReduceMotion ? PLATFORM_ORDER : [...PLATFORM_ORDER, ...PLATFORM_ORDER]).map(
              (pid, i) => (
                <motion.button
                  key={`row1-${pid}-${i}`}
                  type="button"
                  onClick={() => {
                    setFeaturedPlatform(pid);
                    heroRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 1.08, rotate: [-2, 3, -2, 0] }
                  }
                  transition={{ duration: 0.35 }}
                  className="flex shrink-0 items-center gap-2.5 rounded-full border border-zinc-200/90 px-4 py-2.5 text-xs font-extrabold text-zinc-900 shadow-xs"
                  style={{ backgroundColor: MARQUEE_PASTELS[pid] }}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-xs">
                    <PlatformIcon platform={pid} size={16} />
                  </span>
                  <span className="whitespace-nowrap">{PLATFORMS[pid].name}</span>
                </motion.button>
              )
            )}
          </div>

          {/* Row 2: Moving Right */}
          <div
            className={`flex w-max gap-3.5 ${
              shouldReduceMotion
                ? 'hidden'
                : 'publix-marquee-track-right'
            }`}
          >
            {[...PLATFORM_ORDER.slice().reverse(), ...PLATFORM_ORDER.slice().reverse()].map(
              (pid, i) => (
                <motion.button
                  key={`row2-${pid}-${i}`}
                  type="button"
                  onClick={() => onJumpToSection('magic-studio')}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 1.08, rotate: [2, -3, 2, 0] }
                  }
                  transition={{ duration: 0.35 }}
                  className="flex shrink-0 items-center gap-2.5 rounded-full border border-zinc-200/90 px-4 py-2.5 text-xs font-extrabold text-zinc-900 shadow-xs"
                  style={{ backgroundColor: MARQUEE_PASTELS[pid] }}
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-xs">
                    <PlatformIcon platform={pid} size={16} />
                  </span>
                  <span className="whitespace-nowrap">
                    {PLATFORMS[pid].name} · {PLATFORMS[pid].defaultFormat}
                  </span>
                </motion.button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Wave into Scroll-Reveal Statement */}
      <div className="bg-white">
        <WaveDivider fill="#FAF9F7" />
      </div>

      {/* ================================================================== */}
      {/* 3. SCROLL-REVEAL STATEMENT                                         */}
      {/* ================================================================== */}
      <ScrollRevealStatement />

      {/* ================================================================== */}
      {/* 4. FEATURE CARDS (Pastel Bento Grid)                               */}
      {/* ================================================================== */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <StickerBadge text="All-in-One Workspace" bg="#9BCBF0" rotate={-2} />
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Empat ruang kreatif dalam satu atap
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600">
            Pilih modul mana saja untuk mulai merencanakan, meracik, atau menyimpan karya kontenmu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {BENTO_FEATURES.map((card, index) => (
            <motion.button
              key={card.title}
              type="button"
              onClick={() => onJumpToSection(card.target)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.38, delay: index * 0.07 }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -6, rotate: index % 2 === 0 ? -0.6 : 0.6 }
              }
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 p-6 text-left transition-shadow duration-200 hover:shadow-xl sm:p-7 ${card.bg} ${card.border} ${card.span}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                    {card.icon}
                  </span>
                  <StickerBadge
                    text={card.badgeText}
                    bg={card.badgeBg}
                    rotate={index % 2 === 0 ? 4 : -4}
                  />
                </div>

                <p className="mt-5 text-xs font-bold text-zinc-700">{card.kicker}</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-zinc-950">
                  {card.title}
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-zinc-800">
                  {card.desc}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-zinc-900/10 pt-4">
                <span className="text-xs font-bold text-zinc-800">{card.miniTag}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-zinc-950 shadow-xs">
                  <span>Buka</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. HOW IT WORKS (3 Steps + Animated Dashed Doodle Path)            */}
      {/* ================================================================== */}
      <section className="relative bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="mb-12 text-center">
            <div className="mb-3 flex justify-center">
              <CuteSticker kind="bolt" color="#F5D76E" size={40} rotate={8} />
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Cara kerja PUBLIX dalam 3 langkah
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
              Alur simpel dari ide pertama sampai kontenmu siap tayang di semua media sosial.
            </p>
          </div>

          <div className="relative">
            {/* Animated Doodle Dashed Connector on Desktop */}
            <svg
              aria-hidden="true"
              viewBox="0 0 900 90"
              fill="none"
              className="pointer-events-none absolute top-10 right-[14%] left-[14%] hidden h-20 w-[72%] lg:block"
            >
              <motion.path
                d="M10 45 C 160 -5, 290 95, 450 45 C 610 -5, 740 95, 890 45"
                stroke="#18181B"
                strokeOpacity="0.25"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="9 9"
                initial={shouldReduceMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <motion.button
                  key={step.num}
                  type="button"
                  onClick={() => onJumpToSection(step.target)}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.35, delay: idx * 0.1 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  className="flex flex-col items-center rounded-3xl border border-zinc-200/80 bg-[#FAF9F7] p-7 text-center transition-shadow hover:shadow-lg"
                >
                  <motion.span
                    initial={{ rotate: step.rotate }}
                    whileHover={
                      shouldReduceMotion ? undefined : { rotate: step.rotate + 6, scale: 1.08 }
                    }
                    className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-white font-display text-2xl font-extrabold text-zinc-950 shadow-md"
                    style={{ backgroundColor: step.stickerBg }}
                  >
                    {step.num}
                  </motion.span>
                  <h3 className="font-display text-xl font-extrabold text-zinc-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {step.desc}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. CTA PENUTUP                                                     */}
      {/* ================================================================== */}
      <section className="relative bg-white pt-4 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="publix-hero-gradient relative overflow-hidden rounded-[36px] border border-zinc-200/80 px-6 py-14 text-center sm:px-12 sm:py-18 publix-shadow-elevated">
            <div className="pointer-events-none absolute top-6 left-8 hidden sm:block">
              <CuteSticker kind="heart" color="#F2B8C6" size={40} rotate={-12} />
            </div>
            <div className="pointer-events-none absolute right-10 bottom-8 hidden sm:block">
              <CuteSticker kind="smiley" color="#F5D76E" size={44} rotate={10} />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <PublixMascot size={74} excited={confettiActive} mood="happy" />
              <div className="mt-3 mb-4">
                <StickerBadge text="Made with love" bg="#F2B8C6" rotate={-2} />
              </div>

              <h2
                className="font-display font-extrabold tracking-tight text-zinc-950"
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Ready to steal the spotlight?
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
                Masuk ke workspace PUBLIX dan ubah ide konten pertamamu menjadi jadwal siap tayang hari ini.
              </p>

              <div className="relative mt-8 inline-block">
                <ConfettiBurst active={confettiActive} />
                <motion.button
                  type="button"
                  onClick={handleClosingStart}
                  whileHover={
                    shouldReduceMotion ? undefined : { y: -3, rotate: [-0.5, 1, 0] }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-zinc-950 px-8 py-4 text-sm font-extrabold text-white shadow-[0_6px_0_0_#9BCBF0,0_16px_30px_-8px_rgba(24,24,27,0.3)] transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
                >
                  <span>Start Creating</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
              </div>

              {/* Informasi & Kontak Tim Resmi PUBLIX */}
              <div className="mt-9 w-full max-w-md rounded-2xl border border-zinc-200/90 bg-white/95 p-4 text-left publix-shadow sm:p-5">
                <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9BCBF0]/45 text-zinc-950 ring-1 ring-[#9BCBF0]/70">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-extrabold tracking-wide text-zinc-600 uppercase">
                      Email Resmi PUBLIX
                    </p>
                    <a
                      href="mailto:publix.projectx@gmail.com"
                      className="mt-0.5 inline-block break-all font-display text-sm font-extrabold text-zinc-950 underline decoration-[#F2B8C6] decoration-2 underline-offset-4 transition-colors hover:text-zinc-700 sm:text-base"
                    >
                      publix.projectx@gmail.com
                    </a>
                    <p className="mt-0.5 text-[11px] text-zinc-500">
                      Hubungi tim kami untuk kolaborasi, pertanyaan, atau dukungan workspace.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
