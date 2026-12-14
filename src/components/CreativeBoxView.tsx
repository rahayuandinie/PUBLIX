import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  Download,
  Images,
  Play,
  Search,
  Wand2,
  X,
} from 'lucide-react';
import { PLATFORMS, PLATFORM_ORDER } from '../config/platforms';
import {
  CreativeAsset,
  CreativeCategory,
  PlatformId,
  UserAccount,
} from '../types/publix';
import { PublixMascot } from './CuteElements';
import { PlatformIcon } from './PlatformIcon';
import { PlatformPreview } from './PlatformPreview';
import { ResilientImage } from './ResilientImage';

interface CreativeBoxViewProps {
  assets: CreativeAsset[];
  openAssetId?: string | null;
  onClearOpenAsset?: () => void;
  currentUser: UserAccount | null;
  onRequireAuth: () => void;
  onEditInStudio: (asset: CreativeAsset) => void;
  onScheduleAsset: (asset: CreativeAsset) => void;
}

const CATEGORIES: Array<'Semua' | CreativeCategory> = [
  'Semua',
  'Poster & Foto',
  'Video & Reels',
  'Caption & Thread',
  'YouTube & Shorts',
];

export const CreativeBoxView: React.FC<CreativeBoxViewProps> = ({
  assets,
  openAssetId,
  onClearOpenAsset,
  currentUser,
  onRequireAuth,
  onEditInStudio,
  onScheduleAsset,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | CreativeCategory>('Semua');
  const [platformFilter, setPlatformFilter] = useState<PlatformId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<CreativeAsset | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!openAssetId) return;
    const found = assets.find((a) => a.id === openAssetId);
    if (found) {
      setSelectedAsset(found);
    }
    onClearOpenAsset?.();
  }, [openAssetId, assets, onClearOpenAsset]);

  const filteredAssets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return assets.filter((item) => {
      const matchCategory =
        categoryFilter === 'Semua' || item.category === categoryFilter;
      const matchPlatform =
        platformFilter === 'all' || item.platform === platformFilter;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.caption.toLowerCase().includes(q) ||
        item.formatLabel.toLowerCase().includes(q);
      return matchCategory && matchPlatform && matchSearch;
    });
  }, [assets, categoryFilter, platformFilter, searchQuery]);

  const handleCopyCaption = async (asset: CreativeAsset) => {
    const fullText = [
      asset.headline,
      asset.caption,
      asset.cta,
      asset.hashtags.join(' '),
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedId(asset.id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadAsset = (asset: CreativeAsset) => {
    const brief = [
      `PUBLIX CREATIVE BOX — ASSET BRIEF`,
      `Judul: ${asset.title}`,
      `Platform: ${PLATFORMS[asset.platform].name} (${asset.platformFormat})`,
      `Tanggal: ${asset.createdAt}`,
      ``,
      `Headline: ${asset.headline || '-'}`,
      `Caption:`,
      asset.caption,
      ``,
      `CTA: ${asset.cta || '-'}`,
      `Hashtags: ${asset.hashtags.join(' ')}`,
    ].join('\n');

    const blob = new Blob([brief], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${asset.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Vibrant Candy Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl border border-[#A7B77B]/75 bg-gradient-to-r from-[#A7B77B]/30 via-[#FAF9F7] to-[#9BCBF0]/25 p-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-extrabold text-zinc-600">
            MY CREATIVE BOX · Content Library
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            Semua karya, satu tempat.
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Klik kartu mana saja untuk membuka preview seluler, memutar video, menggeser carousel, atau menyalin caption.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari poster, video, carousel..."
            aria-label="Cari konten di Creative Box"
            className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pr-3.5 pl-9 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Tabs & Platform Filter */}
      <div className="mb-7 space-y-3 rounded-2xl border border-zinc-200/80 bg-white p-4 publix-shadow">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-zinc-950 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/70'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-3">
          <button
            type="button"
            onClick={() => setPlatformFilter('all')}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              platformFilter === 'all'
                ? 'border-zinc-900 bg-[#F5D76E]/45 text-zinc-950'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
            }`}
          >
            Semua Platform
          </button>
          {PLATFORM_ORDER.map((pid) => {
            const active = platformFilter === pid;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => setPlatformFilter(pid)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'border-zinc-900 bg-[#9BCBF0]/35 text-zinc-950'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                }`}
              >
                <PlatformIcon platform={pid} size={14} />
                <span>{PLATFORMS[pid].shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optimized Visual Grid (zero layout thrash) */}
      {filteredAssets.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center">
          <PublixMascot size={66} mood="empty" />
          <p className="mt-3 font-display text-base font-bold text-zinc-900">
            {assets.length === 0
              ? currentUser
                ? 'My Creative Box masih kosong'
                : 'Masuk untuk mulai menyimpan karya'
              : 'Belum ada karya yang cocok dengan filter ini'}
          </p>
          <p className="mt-1 max-w-sm text-xs text-zinc-500">
            {assets.length === 0
              ? currentUser
                ? 'Simpan konten dari Magic Studio atau Post & Plan agar tersusun rapi di sini.'
                : 'Ruang kerja masih polos. Masuk atau buat akun terlebih dahulu untuk menambahkan konten Anda.'
              : 'Coba atur ulang kata kunci atau pilih kategori lain.'}
          </p>
          {assets.length === 0 ? (
            !currentUser && (
              <button
                type="button"
                onClick={onRequireAuth}
                className="mt-4 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-zinc-800"
              >
                Masuk / Buat Akun
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('Semua');
                setPlatformFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-bold text-white"
            >
              Reset Filter
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAssets.map((asset) => {
            const aspectClass =
              asset.aspectVariant === 'wide'
                ? 'aspect-video'
                : asset.aspectVariant === 'tall'
                  ? 'aspect-[4/5]'
                  : 'aspect-square';

            return (
              <article
                key={asset.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white transition-transform duration-200 hover:-translate-y-1 hover:border-zinc-300 publix-shadow"
              >
                <button
                  type="button"
                  onClick={() => setSelectedAsset(asset)}
                  className={`relative w-full overflow-hidden bg-zinc-100 text-left focus-visible:outline-2 focus-visible:outline-zinc-900 ${aspectClass}`}
                >
                  <ResilientImage
                    src={asset.thumbnail}
                    alt={asset.title}
                    fallbackTitle={asset.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-3">
                    <PlatformIcon
                      platform={asset.platform}
                      size={17}
                      variant="badge"
                    />
                    {asset.mediaType === 'video' && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-950/80 px-2 py-1 font-mono-num text-[11px] font-semibold text-white">
                        <Play className="h-3 w-3 fill-white" />
                        <span>{asset.duration || '0:45'}</span>
                      </span>
                    )}
                    {asset.mediaType === 'carousel' && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-zinc-950/80 px-2 py-1 text-[11px] font-semibold text-white">
                        <Images className="h-3 w-3" />
                        <span>Carousel</span>
                      </span>
                    )}
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500">
                      {asset.formatLabel} · {asset.createdAt}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedAsset(asset)}
                      className="mt-1 text-left font-display text-base font-extrabold leading-snug text-zinc-950 hover:underline"
                    >
                      {asset.title}
                    </button>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                      {asset.caption}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3">
                    <button
                      type="button"
                      onClick={() => handleCopyCaption(asset)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                    >
                      {copiedId === asset.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEditInStudio(asset)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F5D76E]/55 px-2.5 py-1.5 text-xs font-bold text-zinc-950 hover:bg-[#F5D76E]"
                      >
                        <Wand2 className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadAsset(asset)}
                        aria-label={`Unduh ${asset.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Scrollable Mobile Preview Modal */}
      {selectedAsset && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/60 p-4"
          onClick={() => setSelectedAsset(null)}
        >
          <div className="flex min-h-full items-center justify-center py-6">
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl border border-zinc-200 bg-white p-6 publix-shadow-elevated"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <PlatformIcon
                    platform={selectedAsset.platform}
                    size={20}
                    variant="badge"
                  />
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-zinc-950">
                      {selectedAsset.title}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {selectedAsset.formatLabel} · {selectedAsset.createdAt}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAsset(null)}
                  aria-label="Tutup preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="flex justify-center rounded-2xl bg-[#FAF9F7] p-4 md:col-span-7">
                  <PlatformPreview
                    platform={selectedAsset.platform}
                    format={selectedAsset.platformFormat}
                    headline={selectedAsset.headline}
                    caption={selectedAsset.caption}
                    cta={selectedAsset.cta}
                    hashtags={selectedAsset.hashtags}
                    mediaUrl={selectedAsset.thumbnail}
                    mediaType={selectedAsset.mediaType}
                    carouselSlides={selectedAsset.carouselSlides}
                    duration={selectedAsset.duration}
                    viewsLabel={selectedAsset.viewsLabel}
                    playable
                    mobileFrame
                    authorName={currentUser?.name}
                    authorHandle={currentUser?.handle}
                    authorColor={currentUser?.avatarColor}
                  />
                </div>

                <div className="flex flex-col justify-between space-y-5 md:col-span-5">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-bold text-zinc-500">Caption Lengkap</p>
                      <p className="mt-1 whitespace-pre-line rounded-xl bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-800">
                        {selectedAsset.caption}
                      </p>
                    </div>
                    {selectedAsset.hashtags.length > 0 && (
                      <div>
                        <p className="text-xs font-bold text-zinc-500">Tagar</p>
                        <p className="mt-1 text-xs font-medium text-zinc-700">
                          {selectedAsset.hashtags.join(' ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopyCaption(selectedAsset)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-bold text-zinc-900 hover:bg-zinc-50"
                    >
                      {copiedId === selectedAsset.id ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
                          <span>Caption Disalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Salin Caption</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onEditInStudio(selectedAsset);
                        setSelectedAsset(null);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5D76E]/75 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-[#F5D76E]"
                    >
                      <Wand2 className="h-4 w-4" />
                      <span>Edit di Magic Studio</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onScheduleAsset(selectedAsset);
                        setSelectedAsset(null);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-800"
                    >
                      <Calendar className="h-4 w-4 text-[#9BCBF0]" />
                      <span>Jadwalkan di Post &amp; Plan</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadAsset(selectedAsset)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs font-bold text-zinc-700 hover:bg-zinc-50"
                    >
                      <Download className="h-4 w-4" />
                      <span>Unduh Brief Konten</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
