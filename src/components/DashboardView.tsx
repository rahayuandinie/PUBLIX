import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  FolderOpen,
  Lightbulb,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
  Wand2,
} from 'lucide-react';
import { PLATFORMS, PLATFORM_ORDER, STATUS_CONFIG } from '../config/platforms';
import {
  ActivityItem,
  AppSection,
  ContentIdea,
  CreativeAsset,
  PlatformId,
  ScheduledPost,
  TeamMember,
  UserAccount,
} from '../types/publix';
import { PlatformIcon } from './PlatformIcon';
import { ResilientImage } from './ResilientImage';

interface DashboardViewProps {
  scheduledPosts: ScheduledPost[];
  ideas: ContentIdea[];
  creativeAssets: CreativeAsset[];
  activities: ActivityItem[];
  currentUser: UserAccount | null;
  teamMembers: TeamMember[];
  onOpenAuthModal: () => void;
  onNavigate: (section: AppSection) => void;
  onFilterPlatformInPlanner: (platform: PlatformId) => void;
  onOpenPostDetail: (postId: string) => void;
}

const AnimatedCounter: React.FC<{ value: number }> = ({ value }) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    setDisplay(value);
  }, [value]);

  return <span className="font-mono-num tabular-nums">{display}</span>;
};

export const DashboardView: React.FC<DashboardViewProps> = ({
  scheduledPosts,
  ideas,
  creativeAssets,
  activities,
  currentUser,
  teamMembers,
  onOpenAuthModal,
  onNavigate,
  onFilterPlatformInPlanner,
  onOpenPostDetail,
}) => {
  const totalContent = scheduledPosts.length + creativeAssets.length;
  const inProgressCount = scheduledPosts.filter(
    (p) => p.status === 'Draft' || p.status === 'In Review'
  ).length;
  const needsRevisionOrReviewCount = scheduledPosts.filter(
    (p) => p.status === 'In Review' || p.status === 'Needs Revision'
  ).length;
  const readyOrPublishedCount = scheduledPosts.filter(
    (p) => p.status === 'Approved' || p.status === 'Scheduled' || p.status === 'Published'
  ).length;

  const monthlyCompletionPct =
    scheduledPosts.length > 0
      ? Math.min(100, Math.round((readyOrPublishedCount / scheduledPosts.length) * 100))
      : 0;

  const upcomingPosts = [...scheduledPosts]
    .filter((p) => p.status !== 'Published')
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 4);

  const platformCounts = PLATFORM_ORDER.map((pid) => {
    const count =
      scheduledPosts.filter((p) => p.platforms.includes(pid)).length +
      creativeAssets.filter((a) => a.platform === pid).length;
    return {
      platform: pid,
      name: PLATFORMS[pid].name,
      count,
      color: PLATFORMS[pid].brandColor,
    };
  });
  const maxPlatformCount = Math.max(...platformCounts.map((p) => p.count), 1);

  const kpiCards = [
    {
      label: 'Total Konten & Aset',
      value: totalContent,
      sub: `${ideas.filter((i) => i.saved).length} ide tersimpan siap diolah`,
      cardBg: 'bg-gradient-to-br from-[#9BCBF0]/35 to-white border-[#9BCBF0]/80',
      iconBg: 'bg-[#9BCBF0]',
      icon: <Sparkles className="h-4.5 w-4.5 text-zinc-950" />,
    },
    {
      label: 'Sedang Dibuat',
      value: inProgressCount,
      sub: 'Draft & proses penyuntingan aktif',
      cardBg: 'bg-gradient-to-br from-[#F5D76E]/35 to-white border-[#F5D76E]/80',
      iconBg: 'bg-[#F5D76E]',
      icon: <Wand2 className="h-4.5 w-4.5 text-zinc-950" />,
    },
    {
      label: 'Approval & Revisi',
      value: needsRevisionOrReviewCount,
      sub: 'Menunggu persetujuan atau revisi tim',
      cardBg: 'bg-gradient-to-br from-[#F2B8C6]/35 to-white border-[#F2B8C6]/80',
      iconBg: 'bg-[#F2B8C6]',
      icon: <AlertTriangle className="h-4.5 w-4.5 text-zinc-950" />,
    },
    {
      label: 'Siap & Terjadwal',
      value: readyOrPublishedCount,
      sub: 'Approved, Scheduled, atau Published',
      cardBg: 'bg-gradient-to-br from-[#A7B77B]/35 to-white border-[#A7B77B]/80',
      iconBg: 'bg-[#A7B77B]',
      icon: <CheckCircle2 className="h-4.5 w-4.5 text-zinc-950" />,
    },
  ];

  const quickAccess = [
    {
      title: 'IDEA POP',
      subtitle: 'Cari & simpan ide konten',
      bg: 'bg-[#F2B8C6]/45 hover:bg-[#F2B8C6]/65 border-[#F2B8C6]',
      icon: <Lightbulb className="h-5 w-5 text-zinc-950" />,
      section: 'idea-pop' as AppSection,
    },
    {
      title: 'MAGIC STUDIO',
      subtitle: 'Tulis caption & cek HP preview',
      bg: 'bg-[#F5D76E]/50 hover:bg-[#F5D76E]/70 border-[#F5D76E]',
      icon: <Wand2 className="h-5 w-5 text-zinc-950" />,
      section: 'magic-studio' as AppSection,
    },
    {
      title: 'POST & PLAN',
      subtitle: 'Kalender, approval & revisi',
      bg: 'bg-[#9BCBF0]/45 hover:bg-[#9BCBF0]/65 border-[#9BCBF0]',
      icon: <Calendar className="h-5 w-5 text-zinc-950" />,
      section: 'post-plan' as AppSection,
    },
    {
      title: 'MY CREATIVE BOX',
      subtitle: 'Galeri video & carousel',
      bg: 'bg-[#A7B77B]/40 hover:bg-[#A7B77B]/60 border-[#A7B77B]',
      icon: <FolderOpen className="h-5 w-5 text-zinc-950" />,
      section: 'creative-box' as AppSection,
    },
  ];

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Vibrant Greeting & Account/Team Banner */}
      <div className="mb-8 flex flex-col justify-between gap-6 rounded-3xl border border-[#F5D76E]/70 bg-gradient-to-r from-[#F5D76E]/30 via-[#FAF9F7] to-[#9BCBF0]/30 p-6 sm:flex-row sm:items-center publix-shadow">
        <div>
          <p className="text-xs font-extrabold text-zinc-600">
            Workspace PUBLIX · Desember 2026
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            {currentUser
              ? `Halo, ${currentUser.name}! Yuk wujudkan ide kreatifmu.`
              : 'Halo, Kreator! Selamat datang di ruang kerjamu.'}
          </h1>
          <p className="mt-1.5 text-sm text-zinc-600">
            {currentUser
              ? `Aktif sebagai ${currentUser.role} · ${teamMembers.length + 1} anggota tim memiliki akses workspace.`
              : 'Buat akun atau masuk untuk memunculkan profilmu dan mengundang tim berkolaborasi.'}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
            {currentUser ? (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-bold text-zinc-900 shadow-xs hover:bg-zinc-50"
              >
                <Users className="h-3.5 w-3.5" />
                <span>Kelola Tim &amp; Akses ({teamMembers.length + 1})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuthModal}
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-zinc-800"
              >
                <UserPlus className="h-3.5 w-3.5 text-[#F5D76E]" />
                <span>Masuk / Buat Akun &amp; Tambah Tim</span>
              </button>
            )}
          </div>
        </div>

        <div className="w-full shrink-0 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 sm:w-72">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-700">
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-zinc-900" />
              Progress Target Bulan Ini
            </span>
            <span className="font-mono-num font-bold text-zinc-950">
              {monthlyCompletionPct}%
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F2B8C6] via-[#F5D76E] to-[#9BCBF0] transition-all duration-500"
              style={{ width: `${monthlyCompletionPct}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-zinc-500">
            {readyOrPublishedCount} dari {scheduledPosts.length} agenda konten siap atau sudah tayang
          </p>
        </div>
      </div>

      {/* 4 Vibrant KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className={`rounded-2xl border p-5 transition-transform duration-150 hover:-translate-y-0.5 publix-shadow ${card.cardBg}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-700">{card.label}</span>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-xs ${card.iconBg}`}
              >
                {card.icon}
              </span>
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold text-zinc-950">
              <AnimatedCounter value={card.value} />
            </p>
            <p className="mt-1 text-xs text-zinc-600">{card.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick Access Strip */}
      <section className="mt-8">
        <h2 className="mb-3.5 font-display text-base font-extrabold text-zinc-950">
          Akses Cepat Fitur
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {quickAccess.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onNavigate(item.section)}
              className={`group flex items-center justify-between rounded-2xl border-2 p-4 text-left transition-transform duration-150 hover:-translate-y-0.5 ${item.bg}`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs">
                  {item.icon}
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold text-zinc-950">
                    {item.title}
                  </p>
                  <p className="text-xs font-medium text-zinc-800">{item.subtitle}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-zinc-900 transition-transform group-hover:translate-x-1" />
            </button>
          ))}
        </div>
      </section>

      {/* Main Split: Upcoming Schedule + 6-Platform Stats & Recent Activity */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-zinc-200/80 bg-white p-6 lg:col-span-7 publix-shadow">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-extrabold text-zinc-950">
                Jadwal &amp; Antrean Approval Terdekat
              </h2>
              <p className="text-xs text-zinc-500">
                Klik item mana saja untuk membuka preview seluler, approval, atau kotak revisi
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('post-plan')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 hover:underline whitespace-nowrap"
            >
              <span>Lihat Kalender</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-zinc-100">
            {upcomingPosts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/70 px-5 py-10 text-center">
                <Calendar className="mx-auto h-6 w-6 text-zinc-400" />
                <p className="mt-2 text-sm font-bold text-zinc-900">
                  Belum ada jadwal konten
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {currentUser
                    ? 'Tambahkan jadwal konten pertamamu di Post & Plan atau Magic Studio.'
                    : 'Masuk ke profil Anda terlebih dahulu untuk mulai menambahkan jadwal konten.'}
                </p>
                <button
                  type="button"
                  onClick={currentUser ? () => onNavigate('post-plan') : onOpenAuthModal}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-zinc-800"
                >
                  <span>{currentUser ? 'Tambah Jadwal Sekarang' : 'Masuk / Buat Akun'}</span>
                </button>
              </div>
            ) : (
              upcomingPosts.map((post) => {
                const statusStyle = STATUS_CONFIG[post.status];
                return (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onOpenPostDetail(post.id)}
                    className="flex w-full flex-col justify-between gap-3 py-3.5 text-left transition-colors hover:bg-zinc-50/80 first:pt-0 last:pb-0 sm:flex-row sm:items-center rounded-xl px-1"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <ResilientImage
                        src={post.thumbnail}
                        alt={post.title}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-zinc-200"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-zinc-950">
                          {post.title}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                          <span className="font-mono-num">{post.date}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">{post.time} WIB</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.format}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                      <div className="flex items-center gap-1.5">
                        {post.platforms.map((pid) => (
                          <PlatformIcon key={pid} platform={pid} size={16} variant="badge" />
                        ))}
                      </div>
                      <span
                        className="rounded-lg border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap"
                        style={{
                          backgroundColor: statusStyle.bg,
                          color: statusStyle.text,
                          borderColor: statusStyle.border,
                        }}
                      >
                        {statusStyle.label}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </section>

        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-3xl border border-zinc-200/80 bg-white p-6 publix-shadow">
            <h2 className="font-display text-lg font-extrabold text-zinc-950">
              Distribusi 6 Platform
            </h2>
            <p className="mb-4 text-xs text-zinc-500">
              Klik platform untuk memfilter jadwal di Post &amp; Plan
            </p>

            <div className="space-y-3">
              {platformCounts.map((item) => {
                const widthPct =
                  item.count > 0
                    ? Math.max(12, Math.round((item.count / maxPlatformCount) * 100))
                    : 0;
                return (
                  <button
                    key={item.platform}
                    type="button"
                    onClick={() => onFilterPlatformInPlanner(item.platform)}
                    className="group block w-full rounded-lg text-left focus-visible:outline-2 focus-visible:outline-zinc-900"
                  >
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-zinc-800 group-hover:text-zinc-950">
                        <PlatformIcon platform={item.platform} size={16} />
                        <span>{item.name}</span>
                      </span>
                      <span className="font-mono-num font-bold text-zinc-700">
                        {item.count} konten
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
                      <div
                        className="h-full rounded-full transition-all duration-500 group-hover:opacity-85"
                        style={{
                          width: `${widthPct}%`,
                          backgroundColor:
                            item.platform === 'instagram' ? '#DD2A7B' : item.color,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl border border-zinc-200/80 bg-white p-6 publix-shadow">
            <h2 className="font-display text-lg font-extrabold text-zinc-950">
              Aktivitas Terbaru
            </h2>
            <div className="mt-3 divide-y divide-zinc-100">
              {activities.length === 0 ? (
                <p className="py-4 text-center text-xs text-zinc-500">
                  Belum ada aktivitas di workspace.
                </p>
              ) : (
                activities.slice(0, 4).map((act) => (
                  <div key={act.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="mt-0.5 shrink-0">
                      {act.platform ? (
                        <PlatformIcon platform={act.platform} size={17} />
                      ) : (
                        <Sparkles className="h-4 w-4 text-zinc-500" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium leading-relaxed text-zinc-800">
                        {act.text}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">{act.timeAgo}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
