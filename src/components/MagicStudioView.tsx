import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  FolderPlus,
  Hash,
  ImagePlus,
  Images,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react';
import { PLATFORMS, PLATFORM_ORDER, TONE_OPTIONS } from '../config/platforms';
import { ASSETS, buildTemplateCaption } from '../data/initialData';
import {
  MediaType,
  PlatformFormat,
  PlatformId,
  StudioDraft,
  UserAccount,
} from '../types/publix';
import { PlatformIcon } from './PlatformIcon';
import { PlatformPreview } from './PlatformPreview';
import { ResilientImage } from './ResilientImage';

interface MagicStudioViewProps {
  draft: StudioDraft;
  currentUser: UserAccount | null;
  onRequireAuth: () => void;
  onUpdateDraft: (updater: (prev: StudioDraft) => StudioDraft) => void;
  onScheduleFromStudio: (draft: StudioDraft) => void;
  onSaveToCreativeBox: (draft: StudioDraft) => void;
}

const SAMPLE_MEDIA_PRESETS: Array<{
  label: string;
  url: string;
  type: MediaType;
  slides?: string[];
}> = [
  { label: 'Vertical Reel (Video)', url: ASSETS.verticalReel, type: 'video' },
  { label: 'YouTube Setup (Video)', url: ASSETS.youtubeDesk, type: 'video' },
  {
    label: 'Carousel 3 Slide',
    url: ASSETS.deskFlatlay,
    type: 'carousel',
    slides: [ASSETS.deskFlatlay, ASSETS.productSquare, ASSETS.podcastMic],
  },
  { label: 'Desk Flatlay (Foto)', url: ASSETS.deskFlatlay, type: 'image' },
  { label: 'Podcast Studio (Video)', url: ASSETS.podcastMic, type: 'video' },
];

export const MagicStudioView: React.FC<MagicStudioViewProps> = ({
  draft,
  currentUser,
  onRequireAuth,
  onUpdateDraft,
  onScheduleFromStudio,
  onSaveToCreativeBox,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);
  const [templateNotice, setTemplateNotice] = useState<string | null>(null);

  const platformConfig = PLATFORMS[draft.platform];
  const isX = draft.platform === 'x';
  const combinedXLength = [draft.caption, draft.hashtags.slice(0, 2).join(' ')]
    .filter(Boolean)
    .join(' ').length;
  const xOverLimit = isX && combinedXLength > 280;

  const handlePlatformSelect = (pid: PlatformId) => {
    const cfg = PLATFORMS[pid];
    onUpdateDraft((prev) => ({
      ...prev,
      platform: pid,
      format: cfg.formats.includes(prev.format) ? prev.format : cfg.defaultFormat,
    }));
  };

  const handleFormatSelect = (fmt: PlatformFormat) => {
    onUpdateDraft((prev) => ({
      ...prev,
      format: fmt,
    }));
  };

  const handleToggleHashtag = (tag: string) => {
    onUpdateDraft((prev) => {
      const exists = prev.hashtags.includes(tag);
      return {
        ...prev,
        hashtags: exists
          ? prev.hashtags.filter((t) => t !== tag)
          : [...prev.hashtags, tag],
      };
    });
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (files.length > 1) {
      const urls = Array.from(files).map((f) => URL.createObjectURL(f));
      onUpdateDraft((prev) => ({
        ...prev,
        mediaUrl: urls[0],
        mediaType: 'carousel',
        carouselSlides: urls,
        mediaName: `${files.length} slide carousel`,
      }));
      setUploadSuccessMsg(`${files.length} gambar berhasil ditambahkan sebagai Carousel!`);
      window.setTimeout(() => setUploadSuccessMsg(null), 3500);
      return;
    }

    const file = files[0];
    const isVideo = file.type.startsWith('video/');
    const objectUrl = URL.createObjectURL(file);

    onUpdateDraft((prev) => ({
      ...prev,
      mediaUrl: objectUrl,
      mediaType: isVideo ? 'video' : 'image',
      carouselSlides: undefined,
      mediaName: file.name,
    }));
    setUploadSuccessMsg(`"${file.name}" berhasil ditambahkan ke preview seluler!`);
    window.setTimeout(() => setUploadSuccessMsg(null), 3500);
  };

  const handleApplyCaptionTemplate = () => {
    const generated = buildTemplateCaption({
      idea: draft.idea || draft.headline,
      platform: draft.platform,
      format: draft.format,
      tone: draft.tone,
    });
    onUpdateDraft((prev) => ({
      ...prev,
      headline: generated.headline,
      caption: generated.caption,
      cta: generated.cta,
      hashtags: generated.hashtags,
    }));
    setTemplateNotice(`Template caption ${platformConfig.name} berhasil diterapkan!`);
    window.setTimeout(() => setTemplateNotice(null), 3000);
  };

  const handleTrimForX = () => {
    const tagPart = draft.hashtags.slice(0, 2).join(' ');
    const maxBody = Math.max(80, 275 - tagPart.length);
    const trimmed =
      draft.caption.length > maxBody
        ? `${draft.caption.slice(0, maxBody - 3).trim()}...`
        : draft.caption;
    onUpdateDraft((prev) => ({
      ...prev,
      caption: trimmed,
      hashtags: prev.hashtags.slice(0, 2),
    }));
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Vibrant Header Banner */}
      <div className="mb-7 rounded-3xl border border-[#F5D76E]/80 bg-gradient-to-r from-[#F5D76E]/35 via-[#FAF9F7] to-[#F2B8C6]/30 p-6">
        <p className="text-xs font-extrabold text-zinc-600">
          MAGIC STUDIO · Content &amp; Caption Creator
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
          Ubah ide jadi konten yang memukau.
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Tulis caption, unggah foto/video/carousel, dan cek preview bentuk seluler untuk 6 media sosial secara real-time.
        </p>
      </div>

      {/* Split Screen */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT PANEL: Form & Rules */}
        <div className="space-y-5 rounded-3xl border border-zinc-200/80 bg-white p-6 lg:col-span-6 publix-shadow">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label
                htmlFor="studio-idea"
                className="text-xs font-bold text-zinc-800"
              >
                Ide Konten Utama
              </label>
              <button
                type="button"
                onClick={handleApplyCaptionTemplate}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5D76E]/65 px-3 py-1 text-xs font-bold text-zinc-950 transition-colors hover:bg-[#F5D76E]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Pakai Template Caption</span>
              </button>
            </div>
            <input
              id="studio-idea"
              type="text"
              value={draft.idea}
              onChange={(e) =>
                onUpdateDraft((prev) => ({ ...prev, idea: e.target.value }))
              }
              placeholder="Contoh: Sistem batching konten 3 jam seminggu tanpa burnout"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
            />
            {templateNotice && (
              <p className="mt-1.5 text-[11px] font-semibold text-emerald-700">
                {templateNotice}
              </p>
            )}
          </div>

          {/* Pilih Platform (6 platforms with logos) */}
          <div>
            <span className="mb-1.5 block text-xs font-bold text-zinc-800">
              Platform Tujuan
            </span>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {PLATFORM_ORDER.map((pid) => {
                const active = draft.platform === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => handlePlatformSelect(pid)}
                    aria-pressed={active}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl border py-2.5 px-2 text-[11px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-zinc-900 ${
                      active
                        ? 'border-zinc-900 bg-[#9BCBF0]/35 text-zinc-950 shadow-xs'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                    }`}
                  >
                    <PlatformIcon platform={pid} size={18} />
                    <span className="max-w-full truncate">{PLATFORMS[pid].shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-Format & Tone */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-xs font-bold text-zinc-800">
                Format Konten
              </span>
              <div className="flex flex-wrap gap-1.5">
                {platformConfig.formats.map((fmt) => {
                  const active = draft.format === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => handleFormatSelect(fmt)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                      }`}
                    >
                      {fmt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="studio-tone"
                className="mb-1.5 block text-xs font-bold text-zinc-800"
              >
                Tone of Voice
              </label>
              <select
                id="studio-tone"
                value={draft.tone}
                onChange={(e) =>
                  onUpdateDraft((prev) => ({ ...prev, tone: e.target.value }))
                }
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-2 text-xs font-medium text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
              >
                {TONE_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Headline & CTA */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="studio-headline"
                className="mb-1.5 block text-xs font-bold text-zinc-800"
              >
                Headline / Judul Visual
              </label>
              <input
                id="studio-headline"
                type="text"
                value={draft.headline}
                onChange={(e) =>
                  onUpdateDraft((prev) => ({ ...prev, headline: e.target.value }))
                }
                placeholder="Headline singkat di thumbnail/post..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="studio-cta"
                className="mb-1.5 block text-xs font-bold text-zinc-800"
              >
                Call to Action (CTA)
              </label>
              <input
                id="studio-cta"
                type="text"
                value={draft.cta}
                onChange={(e) =>
                  onUpdateDraft((prev) => ({ ...prev, cta: e.target.value }))
                }
                placeholder="Contoh: Simpan & bagikan ke tim!"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Caption + Rules */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="studio-caption"
                className="text-xs font-bold text-zinc-800"
              >
                Caption / Naskah Konten
              </label>
              <span
                className={`font-mono-num text-[11px] font-bold ${
                  xOverLimit ? 'text-red-600' : 'text-zinc-500'
                }`}
              >
                {isX ? `${combinedXLength} / 280 karakter` : `${draft.caption.length} karakter`}
              </span>
            </div>
            <textarea
              id="studio-caption"
              rows={4}
              value={draft.caption}
              onChange={(e) =>
                onUpdateDraft((prev) => ({ ...prev, caption: e.target.value }))
              }
              placeholder="Tulis caption yang kuat dan relevan..."
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed text-zinc-900 placeholder:text-zinc-400 focus:outline-none ${
                xOverLimit
                  ? 'border-red-400 bg-red-50/40 focus:border-red-600'
                  : 'border-zinc-200 bg-zinc-50/70 focus:border-zinc-900 focus:bg-white'
              }`}
            />

            <div className="mt-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/90 p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-zinc-800">
                  Aturan {platformConfig.name}: {platformConfig.idealCaptionRange}
                </span>
                {xOverLimit && (
                  <button
                    type="button"
                    onClick={handleTrimForX}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-2.5 py-1 text-[11px] font-bold text-red-800 hover:bg-red-200"
                  >
                    <AlertTriangle className="h-3 w-3" />
                    Ringkas ke &le; 280
                  </button>
                )}
              </div>
              <p className="mt-1 text-[11px] text-zinc-500">
                {platformConfig.formatRuleTip}
              </p>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500">
                  <Hash className="h-3 w-3" />
                  Saran Tagar:
                </span>
                {platformConfig.suggestedHashtags.map((tag) => {
                  const active = draft.hashtags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleToggleHashtag(tag)}
                      className={`rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                        active
                          ? 'border-zinc-900 bg-zinc-900 text-white'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Drag-and-Drop Upload (Single or Multi for Carousel) */}
          <div>
            <span className="mb-1.5 block text-xs font-bold text-zinc-800">
              Media (Foto, Video, atau Multi-Gambar Carousel)
            </span>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFiles(e.dataTransfer.files);
              }}
              className={`rounded-2xl border-2 border-dashed p-4 text-center transition-colors ${
                isDragging
                  ? 'border-zinc-900 bg-[#9BCBF0]/25'
                  : 'border-zinc-300 bg-zinc-50/70 hover:border-zinc-400'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />
              <div className="flex flex-col items-center gap-1.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-zinc-800 shadow-xs">
                  <Upload className="h-4.5 w-4.5" />
                </span>
                <p className="text-xs font-semibold text-zinc-800">
                  Seret &amp; lepas file di sini, atau{' '}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="font-bold text-zinc-950 underline"
                  >
                    pilih foto / video / carousel
                  </button>
                </p>
                <p className="text-[11px] text-zinc-500">
                  Pilih beberapa foto sekaligus untuk membuat Carousel interaktif
                </p>
              </div>
            </div>

            {uploadSuccessMsg && (
              <div className="mt-2 flex items-center gap-2 rounded-xl bg-[#A7B77B]/30 px-3 py-2 text-xs font-semibold text-zinc-900">
                <CheckCircle2 className="h-4 w-4 text-zinc-900" />
                <span>{uploadSuccessMsg}</span>
              </div>
            )}

            <div className="mt-3">
              <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-zinc-500">
                <ImagePlus className="h-3.5 w-3.5" />
                Atau pilih preset studio (Video / Carousel / Foto):
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {SAMPLE_MEDIA_PRESETS.map((preset) => {
                  const selected =
                    draft.mediaUrl === preset.url && draft.mediaType === preset.type;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() =>
                        onUpdateDraft((prev) => ({
                          ...prev,
                          mediaUrl: preset.url,
                          mediaType: preset.type,
                          carouselSlides: preset.slides,
                          mediaName: preset.label,
                        }))
                      }
                      className={`flex shrink-0 items-center gap-2 rounded-xl border p-1.5 pr-2.5 text-left transition-colors ${
                        selected
                          ? 'border-zinc-900 bg-[#F5D76E]/45'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <ResilientImage
                        src={preset.url}
                        alt={preset.label}
                        className="h-8 w-8 rounded-lg object-cover"
                      />
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-800 whitespace-nowrap">
                        {preset.type === 'carousel' && <Images className="h-3 w-3" />}
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Live Cellular / Mobile Preview */}
        <div className="lg:col-span-6">
          <div className="sticky top-20 rounded-3xl border border-zinc-200/80 bg-white p-5 sm:p-6 publix-shadow">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Wand2 className="h-4.5 w-4.5 text-zinc-900" />
                <h2 className="font-display text-base font-extrabold text-zinc-950">
                  Live Preview Seluler
                </h2>
              </div>
              <span className="text-xs font-medium text-zinc-500">
                {platformConfig.name} · {draft.format}
              </span>
            </div>

            {/* Scrollable Platform Tabs */}
            <div className="mb-5 flex gap-1.5 overflow-x-auto rounded-2xl bg-zinc-100 p-1.5 no-scrollbar">
              {PLATFORM_ORDER.map((pid) => {
                const active = draft.platform === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => handlePlatformSelect(pid)}
                    className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-zinc-950 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    <PlatformIcon platform={pid} size={15} />
                    <span>{PLATFORMS[pid].shortName}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Frame Preview Stage */}
            <div className="flex justify-center rounded-2xl border border-zinc-100 bg-gradient-to-br from-[#FAF9F7] via-[#F2B8C6]/15 to-[#9BCBF0]/20 p-4 sm:p-6">
              <PlatformPreview
                platform={draft.platform}
                format={draft.format}
                headline={draft.headline}
                caption={draft.caption}
                cta={draft.cta}
                hashtags={draft.hashtags}
                mediaUrl={draft.mediaUrl}
                mediaType={draft.mediaType}
                carouselSlides={draft.carouselSlides}
                playable
                mobileFrame
                plainEmpty={!draft.caption && !draft.mediaUrl && !draft.headline}
                authorName={currentUser?.name}
                authorHandle={currentUser?.handle}
                authorColor={currentUser?.avatarColor}
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  currentUser ? onScheduleFromStudio(draft) : onRequireAuth()
                }
                className="flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-zinc-800 whitespace-nowrap"
              >
                <Calendar className="h-4 w-4 text-[#9BCBF0]" />
                <span>Jadwalkan di Post &amp; Plan</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  currentUser ? onSaveToCreativeBox(draft) : onRequireAuth()
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-xs font-bold text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 whitespace-nowrap"
              >
                <FolderPlus className="h-4 w-4 text-zinc-700" />
                <span>Simpan ke Creative Box</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
