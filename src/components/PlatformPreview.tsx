import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart2,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Globe,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  Music2,
  Pause,
  Play,
  Repeat2,
  Send,
  Share2,
  ThumbsUp,
  User,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { MediaType, PlatformFormat, PlatformId } from '../types/publix';
import { PlatformIcon } from './PlatformIcon';
import { ResilientImage } from './ResilientImage';

interface PlatformPreviewProps {
  platform: PlatformId;
  format: PlatformFormat;
  headline?: string;
  caption: string;
  cta?: string;
  hashtags?: string[];
  mediaUrl: string;
  mediaType?: MediaType;
  carouselSlides?: string[];
  duration?: string;
  viewsLabel?: string;
  compact?: boolean;
  playable?: boolean;
  mobileFrame?: boolean;
  plainEmpty?: boolean;
  authorName?: string;
  authorHandle?: string;
  authorColor?: string;
}

const PlainOrUserAvatar: React.FC<{
  name?: string;
  color?: string;
  sizeClass?: string;
}> = ({ name, color, sizeClass = 'h-9 w-9' }) => {
  if (!name) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-500 ${sizeClass}`}
      >
        <User className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full border border-white text-xs font-extrabold text-zinc-950 shadow-xs ${sizeClass}`}
      style={{ backgroundColor: color || '#F5D76E' }}
    >
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
};

export const PlatformPreview: React.FC<PlatformPreviewProps> = ({
  platform,
  format,
  headline,
  caption,
  cta,
  hashtags = [],
  mediaUrl,
  mediaType = 'image',
  carouselSlides,
  duration = '0:45',
  viewsLabel = '18.4K views',
  compact = false,
  playable = true,
  mobileFrame = false,
  plainEmpty = false,
  authorName,
  authorHandle,
  authorColor,
}) => {
  const [linkedInExpanded, setLinkedInExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const videoElRef = useRef<HTMLVideoElement>(null);

  const displayName = authorName || 'Nama Akun';
  const displayHandle = authorHandle || '@username';
  const effectiveViewsLabel = plainEmpty ? '0 views' : viewsLabel;

  const slides =
    carouselSlides && carouselSlides.length > 0
      ? carouselSlides
      : [];

  useEffect(() => {
    setLinkedInExpanded(false);
    setIsPlaying(false);
    setProgress(0);
    setSlideIndex(0);
  }, [platform, format, mediaUrl, mediaType]);

  const isRealVideoSource =
    mediaType === 'video' &&
    (mediaUrl.startsWith('blob:') ||
      mediaUrl.startsWith('data:video') ||
      /\.(mp4|webm|mov)(\?|$)/i.test(mediaUrl));

  useEffect(() => {
    if (!isPlaying || isRealVideoSource) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 180);
    return () => window.clearInterval(timer);
  }, [isPlaying, isRealVideoSource]);

  const togglePlayVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRealVideoSource && videoElRef.current) {
      if (videoElRef.current.paused) {
        void videoElRef.current.play();
        setIsPlaying(true);
      } else {
        videoElRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((p) => !p);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoElRef.current) {
      videoElRef.current.muted = !isMuted;
    }
    setIsMuted((m) => !m);
  };

  const fullBodyText = [caption, cta, hashtags.join(' ')].filter(Boolean).join('\n\n');

  const formatTickTime = (pct: number) => {
    const totalSec = 45;
    const cur = Math.round((pct / 100) * totalSec);
    return `0:${String(cur).padStart(2, '0')} / ${duration}`;
  };

  const renderMediaSlot = (aspectClass: string, overlayLabel?: string) => {
    // 1. CAROUSEL VIEWER
    if (slides.length > 1) {
      const currentSrc = slides[slideIndex % slides.length] || mediaUrl;
      return (
        <div className={`relative w-full overflow-hidden bg-zinc-100 ${aspectClass}`}>
          <ResilientImage
            src={currentSrc}
            alt={`${headline || 'Slide'} (${slideIndex + 1}/${slides.length})`}
            fallbackTitle={headline || 'Carousel Slide'}
            className="h-full w-full object-cover transition-opacity duration-200"
          />

          {/* Slide Counter */}
          <span className="absolute top-2.5 right-2.5 rounded-full bg-zinc-950/75 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">
            {slideIndex + 1}/{slides.length}
          </span>

          {/* Left / Right Slide Arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
            }}
            aria-label="Slide sebelumnya"
            className="absolute top-1/2 left-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-sm hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlideIndex((prev) => (prev + 1) % slides.length);
            }}
            aria-label="Slide berikutnya"
            className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-sm hover:bg-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* Dots */}
          <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Pilih slide ${idx + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlideIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  idx === slideIndex ? 'w-4 bg-[#F5D76E]' : 'w-1.5 bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      );
    }

    // 2. REAL UPLOADED VIDEO
    if (isRealVideoSource) {
      return (
        <div className={`relative w-full overflow-hidden bg-zinc-950 ${aspectClass}`}>
          <video
            ref={videoElRef}
            src={mediaUrl}
            muted={isMuted}
            loop
            playsInline
            onTimeUpdate={(e) => {
              const el = e.currentTarget;
              if (el.duration > 0) {
                setProgress(Math.round((el.currentTime / el.duration) * 100));
              }
            }}
            onClick={togglePlayVideo}
            className="h-full w-full cursor-pointer object-cover"
          />
          {playable && (
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-2.5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
                  className="pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
              </div>
              {!isPlaying && (
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={togglePlayVideo}
                    aria-label="Putar video"
                    className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-zinc-950 shadow-lg"
                  >
                    <Play className="ml-0.5 h-5 w-5" />
                  </button>
                </div>
              )}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/30">
                <div
                  className="h-full rounded-full bg-[#F5D76E]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      );
    }

    // 3. PLAIN EMPTY MEDIA SLOT (when no media selected yet)
    if (!mediaUrl) {
      return (
        <div
          className={`flex w-full flex-col items-center justify-center bg-zinc-100 px-4 text-center text-zinc-400 ${aspectClass}`}
        >
          <ImageIcon className="h-6 w-6 text-zinc-300" />
          <p className="mt-1.5 text-[11px] font-semibold text-zinc-500">
            Belum ada media
          </p>
        </div>
      );
    }

    // 4. IMAGE OR INTERACTIVE VIDEO PREVIEW
    return (
      <div className={`relative w-full overflow-hidden bg-zinc-100 ${aspectClass}`}>
        <ResilientImage
          src={mediaUrl}
          alt={headline || 'Preview konten PUBLIX'}
          fallbackTitle={headline || 'PUBLIX Studio Visual'}
          className={`h-full w-full object-cover transition-transform duration-700 ${
            isPlaying ? 'scale-110' : 'scale-100'
          }`}
        />

        {overlayLabel && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3.5 text-white">
            <p className="text-xs font-bold leading-snug">{overlayLabel}</p>
          </div>
        )}

        {mediaType === 'video' && playable && (
          <div className="absolute inset-0 flex flex-col justify-between bg-black/15 p-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md bg-black/70 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-white">
                {isPlaying ? formatTickTime(progress) : duration}
              </span>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Nyalakan audio' : 'Bisukan audio'}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={togglePlayVideo}
                aria-label={isPlaying ? 'Jeda video preview' : 'Putar video preview'}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow-lg transition-transform hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5" />
                )}
              </button>
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(
                  0,
                  Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100))
                );
                setProgress(pct);
              }}
              className="h-2 w-full cursor-pointer overflow-hidden rounded-full bg-white/35"
              title="Klik untuk geser durasi video"
            >
              <div
                className="h-full rounded-full bg-[#F5D76E] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderPlatformCard = () => {
    // 1. FACEBOOK POST
    if (platform === 'facebook') {
      return (
        <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white text-zinc-900">
          <div className="flex items-center justify-between px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-8 w-8" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-zinc-900">
                    {authorName ? `${authorName} Page` : 'Nama Halaman'}
                  </span>
                  <PlatformIcon platform="facebook" size={13} />
                </div>
                <div className="flex items-center gap-1 text-[10px] text-zinc-500">
                  <span>Baru saja</span>
                  <span aria-hidden="true">·</span>
                  <Globe className="h-2.5 w-2.5" />
                </div>
              </div>
            </div>
            <MoreHorizontal className="h-4 w-4 text-zinc-400" />
          </div>

          <div className="px-3.5 pb-2.5 text-xs leading-relaxed text-zinc-800 whitespace-pre-line">
            {headline && <p className="mb-1 font-bold text-zinc-900">{headline}</p>}
            {caption ? (
              <p className={compact ? 'line-clamp-3' : ''}>{caption}</p>
            ) : (
              <p className="text-zinc-400">Belum ada caption...</p>
            )}
            {cta && !compact && <p className="mt-1 font-medium text-[#1877F2]">{cta}</p>}
            {hashtags.length > 0 && !compact && (
              <p className="mt-1 text-[11px] font-medium text-[#1877F2]/90">
                {hashtags.join(' ')}
              </p>
            )}
          </div>

          {renderMediaSlot(compact ? 'aspect-[16/10]' : 'aspect-[4/3]')}

          <div className="flex items-center justify-between border-b border-zinc-100 px-3.5 py-1.5 text-[10px] text-zinc-500">
            <span>{plainEmpty ? '0 Suka' : '128 Suka'}</span>
            <span>{plainEmpty ? '0 Komentar' : '24 Komentar · 12 Share'}</span>
          </div>

          <div className="grid grid-cols-3 divide-x divide-zinc-100 py-1 text-[11px] font-semibold text-zinc-600">
            <div className="flex items-center justify-center gap-1 py-1.5">
              <ThumbsUp className="h-3.5 w-3.5 text-[#1877F2]" />
              <span>Like</span>
            </div>
            <div className="flex items-center justify-center gap-1 py-1.5">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Comment</span>
            </div>
            <div className="flex items-center justify-center gap-1 py-1.5">
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </div>
          </div>
        </div>
      );
    }

    // 2. X / TWITTER POST
    if (platform === 'x') {
      const xText = [caption, hashtags.slice(0, 2).join(' ')].filter(Boolean).join(' ');
      const charCount = xText.length;
      const isOverLimit = charCount > 280;

      return (
        <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-3.5 text-zinc-900">
          <div className="flex gap-2.5">
            <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-9 w-9" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1">
                  <span className="truncate text-xs font-bold text-zinc-950">
                    {displayName}
                  </span>
                  <span className="truncate text-[11px] text-zinc-500">
                    {displayHandle}
                  </span>
                </div>
                <PlatformIcon platform="x" size={14} />
              </div>

              {xText ? (
                <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-zinc-900">
                  {xText}
                </p>
              ) : (
                <p className="mt-1.5 text-xs text-zinc-400">Belum ada caption...</p>
              )}

              {mediaType !== 'text' && (
                <div className="mt-2.5 overflow-hidden rounded-xl border border-zinc-200/80">
                  {renderMediaSlot(compact ? 'aspect-[16/9]' : 'aspect-[16/10]')}
                </div>
              )}

              <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
                <span className="inline-flex items-center gap-1">
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span className="font-mono-num">{plainEmpty ? '0' : '18'}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Repeat2 className="h-3.5 w-3.5" />
                  <span className="font-mono-num">{plainEmpty ? '0' : '42'}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Heart className="h-3.5 w-3.5" />
                  <span className="font-mono-num">{plainEmpty ? '0' : '219'}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <BarChart2 className="h-3.5 w-3.5" />
                  <span className="font-mono-num">{plainEmpty ? '0' : '4.8K'}</span>
                </span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono-num text-[10px] font-bold ${
                    isOverLimit
                      ? 'bg-red-100 text-red-700'
                      : 'bg-zinc-100 text-zinc-700'
                  }`}
                >
                  {charCount}/280
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 3. LINKEDIN POST
    if (platform === 'linkedin') {
      const longText = fullBodyText || caption;
      const needsTruncate = longText.length > 130 && !linkedInExpanded;
      const shownText = needsTruncate ? `${longText.slice(0, 130).trim()}...` : longText;

      return (
        <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white text-zinc-900">
          <div className="flex items-start justify-between px-3.5 pt-3 pb-2">
            <div className="flex items-center gap-2.5">
              <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-9 w-9" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-zinc-900">{displayName}</span>
                  <PlatformIcon platform="linkedin" size={13} />
                </div>
                <p className="text-[10px] text-zinc-500">
                  {authorName ? 'Member Workspace' : 'Jabatan / Profesi'}
                </p>
              </div>
            </div>
            <MoreHorizontal className="h-4 w-4 text-zinc-400" />
          </div>

          <div className="px-3.5 pb-2.5 text-xs leading-relaxed text-zinc-800 whitespace-pre-line">
            {headline && <p className="mb-1 font-bold text-zinc-950">{headline}</p>}
            {shownText ? (
              <span>{shownText}</span>
            ) : (
              <span className="text-zinc-400">Belum ada caption...</span>
            )}
            {longText.length > 130 && (
              <button
                type="button"
                onClick={() => setLinkedInExpanded((v) => !v)}
                className="ml-1.5 font-semibold text-[#0A66C2] hover:underline"
              >
                {linkedInExpanded ? 'see less' : 'see more'}
              </button>
            )}
          </div>

          {renderMediaSlot(compact ? 'aspect-[16/10]' : 'aspect-[4/3]')}

          <div className="flex items-center justify-between border-b border-zinc-100 px-3.5 py-1.5 text-[10px] text-zinc-500">
            <span>{plainEmpty ? '0 reactions' : '86 reactions'}</span>
            <span>{plainEmpty ? '0 comments' : '14 comments · 9 reposts'}</span>
          </div>

          <div className="grid grid-cols-4 py-1 text-[10px] font-semibold text-zinc-600">
            <div className="flex items-center justify-center gap-1 py-1.5">
              <ThumbsUp className="h-3.5 w-3.5 text-[#0A66C2]" />
              <span>Like</span>
            </div>
            <div className="flex items-center justify-center gap-1 py-1.5">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Comment</span>
            </div>
            <div className="flex items-center justify-center gap-1 py-1.5">
              <Repeat2 className="h-3.5 w-3.5" />
              <span>Repost</span>
            </div>
            <div className="flex items-center justify-center gap-1 py-1.5">
              <Send className="h-3.5 w-3.5" />
              <span>Send</span>
            </div>
          </div>
        </div>
      );
    }

    // 4. YOUTUBE SHORTS (9:16)
    if (platform === 'youtube' && format === 'YouTube Shorts') {
      return (
        <div className="relative w-full overflow-hidden rounded-2xl bg-zinc-950 text-white">
          <div className="relative aspect-[9/15] w-full overflow-hidden">
            {renderMediaSlot('h-full w-full')}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />

            <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold">
              <PlatformIcon platform="youtube" size={13} />
              <span>Shorts</span>
            </div>

            <div className="pointer-events-none absolute right-3 bottom-14 flex flex-col items-center gap-3 text-center text-[10px]">
              <div className="flex flex-col items-center gap-0.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45">
                  <ThumbsUp className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono-num">{plainEmpty ? '0' : '2.4K'}</span>
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45">
                  <MessageCircle className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono-num">{plainEmpty ? '0' : '148'}</span>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-3 bottom-3 pr-11">
              <div className="mb-1.5 flex items-center gap-2">
                <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-6 w-6" />
                <span className="text-[11px] font-semibold">{displayHandle}</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-zinc-950">
                  Subscribe
                </span>
              </div>
              <p className="line-clamp-2 text-[11px] font-semibold leading-snug text-white">
                {headline || caption || 'Belum ada judul Shorts'}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 5. YOUTUBE VIDEO (16:9)
    if (platform === 'youtube') {
      return (
        <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white text-zinc-900">
          {renderMediaSlot('aspect-video')}
          <div className="flex gap-2.5 p-3">
            <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-8 w-8" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h4 className="line-clamp-2 text-xs font-bold leading-snug text-zinc-950">
                  {headline || 'Judul Video YouTube'}
                </h4>
                <PlatformIcon platform="youtube" size={15} className="mt-0.5 shrink-0" />
              </div>
              <p className="mt-1 text-[10px] text-zinc-500">
                {authorName ? `${authorName} Channel` : 'Nama Channel'} ·{' '}
                <span className="font-mono-num">{effectiveViewsLabel}</span>
              </p>
              {!compact && (
                <p className="mt-2 line-clamp-2 rounded-lg bg-zinc-50 p-2 text-[11px] leading-relaxed text-zinc-600">
                  {caption || 'Belum ada deskripsi video...'}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }

    // 6. TIKTOK (9:16)
    if (platform === 'tiktok') {
      return (
        <div className="relative w-full overflow-hidden rounded-2xl bg-zinc-950 text-white">
          <div className="relative aspect-[9/15] w-full overflow-hidden">
            {renderMediaSlot('h-full w-full')}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />

            <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-semibold">
              <span className="text-white/75">Following</span>
              <span className="border-b-2 border-white pb-0.5 text-white">For You</span>
              <PlatformIcon platform="tiktok" size={15} variant="monochrome" />
            </div>

            <div className="pointer-events-none absolute right-2.5 bottom-14 flex flex-col items-center gap-2.5 text-[10px]">
              <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-8 w-8" />
              <div className="flex flex-col items-center gap-0.5">
                <Heart className="h-5 w-5 fill-[#FE2C55] text-[#FE2C55]" />
                <span className="font-mono-num">{plainEmpty ? '0' : '12.8K'}</span>
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <MessageCircle className="h-5 w-5" />
                <span className="font-mono-num">{plainEmpty ? '0' : '342'}</span>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-3 bottom-3 pr-10">
              <p className="text-[11px] font-bold">{displayHandle}</p>
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-white/95">
                {headline ? `${headline} — ` : ''}
                {caption || 'Belum ada caption TikTok'}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-white/80">
                <Music2 className="h-3 w-3" />
                <span className="truncate">Original Sound · {displayName}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 7. INSTAGRAM (Story / Reels 9:16 vs Feed)
    if (format === 'Story' || format === 'Reels') {
      return (
        <div className="relative w-full overflow-hidden rounded-2xl bg-zinc-950 text-white">
          <div className="relative aspect-[9/15] w-full overflow-hidden">
            {renderMediaSlot('h-full w-full')}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

            {format === 'Story' && (
              <div className="pointer-events-none absolute top-2 inset-x-3 flex gap-1">
                <div className="h-0.5 flex-1 rounded-full bg-white" />
                <div className="h-0.5 flex-1 rounded-full bg-white/40" />
                <div className="h-0.5 flex-1 rounded-full bg-white/40" />
              </div>
            )}

            <div className="pointer-events-none absolute top-4 inset-x-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-6 w-6" />
                <span className="text-[11px] font-semibold">
                  {displayHandle.replace('@', '')}
                </span>
              </div>
              <span className="rounded-md bg-black/50 px-2 py-0.5 text-[10px] font-semibold">
                {format}
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-3 bottom-3">
              {headline && (
                <div className="mb-1.5 inline-block rounded-lg bg-white/95 px-2 py-0.5 text-[10px] font-bold text-zinc-950">
                  {headline}
                </div>
              )}
              <p className="line-clamp-2 text-[11px] leading-snug text-white/95">
                {caption || 'Belum ada caption'}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // INSTAGRAM FEED DEFAULT
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-white text-zinc-900">
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2">
            <PlainOrUserAvatar name={authorName} color={authorColor} sizeClass="h-7 w-7" />
            <div>
              <p className="text-xs font-bold text-zinc-950">
                {displayHandle.replace('@', '')}
              </p>
              <p className="text-[9px] text-zinc-500">Feed Preview</p>
            </div>
          </div>
          <PlatformIcon platform="instagram" size={15} />
        </div>

        {renderMediaSlot('aspect-[4/3]', slides.length > 1 ? undefined : headline)}

        <div className="px-3 pt-2 pb-3">
          <div className="mb-1.5 flex items-center justify-between text-zinc-800">
            <div className="flex items-center gap-2.5">
              <Heart className="h-4.5 w-4.5" />
              <MessageCircle className="h-4.5 w-4.5" />
              <Send className="h-4.5 w-4.5" />
            </div>
            <Bookmark className="h-4.5 w-4.5" />
          </div>
          <p className="text-[11px] font-bold text-zinc-900">
            {plainEmpty ? '0 likes' : '1,248 likes'}
          </p>
          <p className="mt-0.5 line-clamp-3 text-[11px] leading-relaxed text-zinc-700">
            <span className="mr-1.5 font-bold text-zinc-950">
              {displayHandle.replace('@', '')}
            </span>
            {caption || <span className="text-zinc-400">Belum ada caption...</span>}
          </p>
          {hashtags.length > 0 && !compact && (
            <p className="mt-1 text-[10px] font-medium text-[#515BD4]">{hashtags.join(' ')}</p>
          )}
        </div>
      </div>
    );
  };

  if (!mobileFrame) {
    return <div className="w-full max-w-[400px]">{renderPlatformCard()}</div>;
  }

  // SLEEK CELLULAR / MOBILE PHONE SHELL
  return (
    <div className="mx-auto w-full max-w-[310px] rounded-[36px] border-[6px] border-zinc-900 bg-zinc-900 p-1.5 shadow-xl">
      <div className="overflow-hidden rounded-[28px] bg-[#FAF9F7]">
        {/* Mobile Status Bar */}
        <div className="flex items-center justify-between bg-white px-4 pt-2 pb-1.5 text-[10px] font-bold text-zinc-900">
          <span className="font-mono-num">09:41</span>
          <span className="h-3.5 w-16 rounded-full bg-zinc-900" aria-hidden="true" />
          <span className="flex items-center gap-1">
            <Wifi className="h-3 w-3" />
            <span className="inline-block h-2.5 w-4 rounded-sm border border-zinc-900 p-[1px]">
              <span className="block h-full w-3/4 bg-zinc-900" />
            </span>
          </span>
        </div>

        {/* Mobile Screen Viewport */}
        <div className="p-2">{renderPlatformCard()}</div>

        {/* Mobile Home Indicator */}
        <div className="flex justify-center bg-white pt-1.5 pb-2">
          <span className="h-1 w-24 rounded-full bg-zinc-300" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
