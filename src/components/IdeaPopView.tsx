import React, { useState } from 'react';
import { Bookmark, Check, Lightbulb, Sparkles, Wand2 } from 'lucide-react';
import { PLATFORMS, PLATFORM_ORDER, STYLE_OPTIONS } from '../config/platforms';
import { buildTemplateIdeas } from '../data/initialData';
import { ContentIdea, PlatformId, UserAccount } from '../types/publix';
import { PublixMascot } from './CuteElements';
import { PlatformIcon } from './PlatformIcon';

interface IdeaPopViewProps {
  ideas: ContentIdea[];
  currentUser: UserAccount | null;
  onRequireAuth: () => void;
  onAddGeneratedIdeas: (newIdeas: ContentIdea[]) => void;
  onToggleSaveIdea: (ideaId: string) => void;
  onDevelopIdea: (idea: ContentIdea) => void;
}

const GOAL_OPTIONS = [
  'Edukasi & Saveable',
  'Engagement & Diskusi Komunitas',
  'Brand Awareness & Jangkauan',
  'Konversi & Traffic Link',
];

const THEME_SUGGESTIONS = [
  'Produktivitas Kreator',
  'Review Tools Digital',
  'Personal Branding 2026',
  'Behind The Scenes Studio',
];

export const IdeaPopView: React.FC<IdeaPopViewProps> = ({
  ideas,
  currentUser,
  onRequireAuth,
  onAddGeneratedIdeas,
  onToggleSaveIdea,
  onDevelopIdea,
}) => {
  const [theme, setTheme] = useState('');
  const [goal, setGoal] = useState(GOAL_OPTIONS[0]);
  const [audience, setAudience] = useState('Kreator muda, mahasiswa & pekerja digital');
  const [selectedPlatforms, setSelectedPlatforms] = useState<PlatformId[]>([
    'instagram',
    'youtube',
    'x',
  ]);
  const [style, setStyle] = useState(STYLE_OPTIONS[0]);
  const [activeTab, setActiveTab] = useState<'all' | 'saved'>('all');
  const [notice, setNotice] = useState<string | null>(null);

  const togglePlatform = (platform: PlatformId) => {
    setSelectedPlatforms((prev) => {
      if (prev.includes(platform)) {
        return prev.length > 1 ? prev.filter((p) => p !== platform) : prev;
      }
      return [...prev, platform];
    });
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onRequireAuth();
      return;
    }
    const effectiveTheme = theme.trim() || 'Produktivitas & Creative Workflow';
    const generated = buildTemplateIdeas({
      theme: effectiveTheme,
      goal,
      audience,
      platforms: selectedPlatforms,
      style,
    });
    onAddGeneratedIdeas(generated);
    setActiveTab('all');
    setNotice(`4 kartu ide kreatif untuk tema "${effectiveTheme}" berhasil dibuat!`);
    window.setTimeout(() => setNotice(null), 3500);
  };

  const visibleIdeas = activeTab === 'saved' ? ideas.filter((i) => i.saved) : ideas;
  const savedCount = ideas.filter((i) => i.saved).length;

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Vibrant Candy Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-3xl border border-[#F2B8C6]/80 bg-gradient-to-r from-[#F2B8C6]/35 via-[#FAF9F7] to-[#F5D76E]/30 p-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-extrabold text-zinc-600">
            IDEA POP · Smart Content Idea Planner
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            Tuangkan ide, jadi rencana konten.
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Pilih tema, audiens, dan platform tujuan — lalu simpan atau langsung kembangkan di Magic Studio.
          </p>
        </div>

        <div className="flex items-center gap-1 self-start rounded-xl bg-white/90 p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-zinc-950 text-white'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Semua Ide ({ideas.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
              activeTab === 'saved'
                ? 'bg-zinc-950 text-white'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            Tersimpan ({savedCount})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT FORM */}
        <form
          onSubmit={handleGenerate}
          className="h-fit rounded-3xl border border-zinc-200/80 bg-white p-6 lg:col-span-5 publix-shadow"
        >
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5D76E]/65 text-zinc-950">
              <Lightbulb className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-base font-extrabold text-zinc-950">
                Brief Ide Konten
              </h2>
              <p className="text-xs text-zinc-500">
                Isi detail singkat untuk merangkai kartu ide siap eksekusi
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="idea-theme"
                className="mb-1.5 block text-xs font-bold text-zinc-800"
              >
                Tema Konten
              </label>
              <input
                id="idea-theme"
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="Contoh: Tips produktivitas untuk mahasiswa..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {THEME_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setTheme(s)}
                    className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-950"
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="idea-goal"
                className="mb-1.5 block text-xs font-bold text-zinc-800"
              >
                Tujuan Komunikasi
              </label>
              <select
                id="idea-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
              >
                {GOAL_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="idea-audience"
                className="mb-1.5 block text-xs font-bold text-zinc-800"
              >
                Target Audiens
              </label>
              <input
                id="idea-audience"
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="Siapa yang akan menonton atau membaca?"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-bold text-zinc-800">
                Platform Media Sosial (Multi-Pilih)
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PLATFORM_ORDER.map((pid) => {
                  const selected = selectedPlatforms.includes(pid);
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => togglePlatform(pid)}
                      aria-pressed={selected}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-zinc-900 ${
                        selected
                          ? 'border-zinc-900 bg-[#F5D76E]/45 text-zinc-950 shadow-xs'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                      }`}
                    >
                      <PlatformIcon platform={pid} size={16} />
                      <span className="truncate">{PLATFORMS[pid].shortName}</span>
                      {selected && <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-zinc-900" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="idea-style"
                className="mb-1.5 block text-xs font-bold text-zinc-800"
              >
                Gaya Konten
              </label>
              <select
                id="idea-style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
              >
                {STYLE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
          >
            <Sparkles className="h-4 w-4 text-[#F5D76E]" />
            <span>Buat Kartu Ide Konten</span>
          </button>

          {notice && (
            <p className="mt-3 rounded-xl bg-[#A7B77B]/30 px-3 py-2 text-xs font-semibold text-zinc-900">
              {notice}
            </p>
          )}
        </form>

        {/* RIGHT IDEA CARDS GRID (Optimized, no layout prop lag) */}
        <div className="lg:col-span-7">
          {visibleIdeas.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center">
              <PublixMascot size={68} mood="empty" />
              <p className="mt-3 font-display text-base font-bold text-zinc-900">
                {currentUser
                  ? 'Belum ada ide konten di sini'
                  : 'Masuk untuk mulai menyimpan ide konten'}
              </p>
              <p className="mt-1 max-w-sm text-xs text-zinc-500">
                {currentUser
                  ? 'Isi formulir di sebelah kiri lalu klik "Buat Kartu Ide Konten" untuk menambahkan ide baru.'
                  : 'Ruang kerja masih polos. Masuk atau buat akun terlebih dahulu untuk menambahkan kartu ide Anda.'}
              </p>
              {!currentUser && (
                <button
                  type="button"
                  onClick={onRequireAuth}
                  className="mt-4 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-zinc-800"
                >
                  Masuk / Buat Akun
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {visibleIdeas.map((idea) => (
                <article
                  key={idea.id}
                  className="flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-5 transition-transform duration-200 hover:-translate-y-1 hover:border-zinc-300 publix-shadow"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {idea.platforms.map((pid) => (
                          <PlatformIcon
                            key={pid}
                            platform={pid}
                            size={16}
                            variant="badge"
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSaveIdea(idea.id)}
                        aria-label={idea.saved ? 'Hapus dari ide tersimpan' : 'Simpan ide'}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                          idea.saved
                            ? 'border-[#F2B8C6] bg-[#F2B8C6]/45 text-zinc-950'
                            : 'border-zinc-200 bg-white text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${idea.saved ? 'fill-zinc-950' : ''}`}
                        />
                      </button>
                    </div>

                    <h3 className="mt-3 font-display text-base font-extrabold leading-snug text-zinc-950">
                      {idea.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                      {idea.description}
                    </p>

                    {idea.hook && (
                      <div className="mt-3 rounded-xl bg-zinc-50 p-2.5 text-[11px] leading-relaxed text-zinc-700">
                        <span className="font-bold text-zinc-900">Hook: </span>
                        &ldquo;{idea.hook}&rdquo;
                      </div>
                    )}

                    <div className="mt-3 space-y-1 text-[11px] text-zinc-500">
                      <p>
                        <span className="font-semibold text-zinc-700">Format:</span>{' '}
                        {idea.format}
                      </p>
                      <p>
                        <span className="font-semibold text-zinc-700">Audiens:</span>{' '}
                        {idea.audience}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3.5">
                    <span className="text-[11px] text-zinc-400">{idea.createdAt}</span>
                    <button
                      type="button"
                      onClick={() => onDevelopIdea(idea)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5D76E]/65 px-3 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-[#F5D76E] whitespace-nowrap"
                    >
                      <Wand2 className="h-3.5 w-3.5" />
                      <span>Kembangkan Konten</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
