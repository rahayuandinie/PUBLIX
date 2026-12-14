import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar as CalendarIcon,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FolderPlus,
  Images,
  MessageSquarePlus,
  Play,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { PLATFORMS, PLATFORM_ORDER, STATUS_CONFIG } from '../config/platforms';
import { ASSETS } from '../data/initialData';
import {
  ContentStatus,
  MediaType,
  PlatformFormat,
  PlatformId,
  RevisionNote,
  ScheduledPost,
  TeamMember,
  UserAccount,
} from '../types/publix';
import { PlatformIcon } from './PlatformIcon';
import { PlatformPreview } from './PlatformPreview';
import { ResilientImage } from './ResilientImage';

interface PostPlanViewProps {
  posts: ScheduledPost[];
  initialPlatformFilter?: PlatformId | 'all';
  openPostId?: string | null;
  onClearOpenPost?: () => void;
  currentUser: UserAccount | null;
  teamMembers: TeamMember[];
  onRequireAuth: () => void;
  onAddPost: (post: ScheduledPost) => void;
  onUpdatePost: (post: ScheduledPost) => void;
  onDeletePost: (postId: string) => void;
  onSavePostToBox: (post: ScheduledPost) => void;
}

type CalendarViewMode = 'month' | 'week' | 'day';

const STATUS_OPTIONS: ContentStatus[] = [
  'Draft',
  'In Review',
  'Needs Revision',
  'Approved',
  'Scheduled',
  'Published',
];

const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

const THUMB_PRESETS: Array<{ label: string; url: string; mediaType: MediaType }> = [
  { label: 'Vertical Reel', url: ASSETS.verticalReel, mediaType: 'video' },
  { label: 'YouTube Setup', url: ASSETS.youtubeDesk, mediaType: 'video' },
  { label: 'Desk Flatlay', url: ASSETS.deskFlatlay, mediaType: 'image' },
  { label: 'Carousel Moodboard', url: ASSETS.productSquare, mediaType: 'carousel' },
  { label: 'Podcast Studio', url: ASSETS.podcastMic, mediaType: 'video' },
];

function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getMonthLabel(date: Date): string {
  return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}

export const PostPlanView: React.FC<PostPlanViewProps> = ({
  posts,
  initialPlatformFilter = 'all',
  openPostId,
  onClearOpenPost,
  currentUser,
  teamMembers,
  onRequireAuth,
  onAddPost,
  onUpdatePost,
  onDeletePost,
  onSavePostToBox,
}) => {
  const [viewMode, setViewMode] = useState<CalendarViewMode>('month');
  const [cursorDate, setCursorDate] = useState<Date>(new Date(2026, 11, 9));
  const [selectedDayKey, setSelectedDayKey] = useState<string>('2026-12-09');
  const [platformFilter, setPlatformFilter] = useState<PlatformId | 'all'>(
    initialPlatformFilter
  );
  const [statusFilter, setStatusFilter] = useState<ContentStatus | 'all'>('all');
  const [draggedPostId, setDraggedPostId] = useState<string | null>(null);
  const [dragOverDateKey, setDragOverDateKey] = useState<string | null>(null);

  // Modal state (Add new OR Detail/Approval/Revision)
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<ScheduledPost | null>(null);
  const [previewPlatformIdx, setPreviewPlatformIdx] = useState(0);

  // Form fields
  const [formTitle, setFormTitle] = useState('');
  const [formHeadline, setFormHeadline] = useState('');
  const [formCaption, setFormCaption] = useState('');
  const [formCta, setFormCta] = useState('');
  const [formDate, setFormDate] = useState('2026-12-12');
  const [formTime, setFormTime] = useState('18:00');
  const [formPlatforms, setFormPlatforms] = useState<PlatformId[]>(['instagram']);
  const [formFormat, setFormFormat] = useState<PlatformFormat>('Reels');
  const [formStatus, setFormStatus] = useState<ContentStatus>('Draft');
  const [formThumb, setFormThumb] = useState(ASSETS.verticalReel);
  const [formMediaType, setFormMediaType] = useState<MediaType>('image');
  const [formAssignee, setFormAssignee] = useState('Tim Konten');
  const [revisionInput, setRevisionInput] = useState('');

  // Open specific post when triggered by Notification click
  useEffect(() => {
    if (!openPostId) return;
    const target = posts.find((p) => p.id === openPostId);
    if (target) {
      openEditModal(target);
      setSelectedDayKey(target.date);
    }
    onClearOpenPost?.();
  }, [openPostId, posts, onClearOpenPost]);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchPlatform =
        platformFilter === 'all' || p.platforms.includes(platformFilter);
      const matchStatus = statusFilter === 'all' || p.status === statusFilter;
      return matchPlatform && matchStatus;
    });
  }, [posts, platformFilter, statusFilter]);

  const postsByDate = useMemo(() => {
    const map: Record<string, ScheduledPost[]> = {};
    for (const p of filteredPosts) {
      if (!map[p.date]) map[p.date] = [];
      map[p.date].push(p);
    }
    return map;
  }, [filteredPosts]);

  const monthDays = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const cells: Array<{ date: Date; inMonth: boolean; key: string }> = [];

    for (let i = startOffset - 1; i >= 0; i--) {
      const d = new Date(year, month, -i);
      cells.push({ date: d, inMonth: false, key: formatDateKey(d) });
    }
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const d = new Date(year, month, day);
      cells.push({ date: d, inMonth: true, key: formatDateKey(d) });
    }
    while (cells.length % 7 !== 0) {
      const d = new Date(
        year,
        month + 1,
        cells.length - (startOffset + lastDay.getDate()) + 1
      );
      cells.push({ date: d, inMonth: false, key: formatDateKey(d) });
    }
    return cells;
  }, [cursorDate]);

  const weekDays = useMemo(() => {
    const base = new Date(`${selectedDayKey}T00:00:00`);
    const mondayOffset = (base.getDay() + 6) % 7;
    const monday = new Date(base);
    monday.setDate(base.getDate() - mondayOffset);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return { date: d, key: formatDateKey(d) };
    });
  }, [selectedDayKey]);

  const navigatePeriod = (dir: -1 | 1) => {
    if (viewMode === 'month') {
      setCursorDate(
        (prev) => new Date(prev.getFullYear(), prev.getMonth() + dir, 1)
      );
    } else if (viewMode === 'week') {
      const d = new Date(`${selectedDayKey}T00:00:00`);
      d.setDate(d.getDate() + dir * 7);
      setSelectedDayKey(formatDateKey(d));
      setCursorDate(d);
    } else {
      const d = new Date(`${selectedDayKey}T00:00:00`);
      d.setDate(d.getDate() + dir);
      setSelectedDayKey(formatDateKey(d));
      setCursorDate(d);
    }
  };

  const openCreateModal = (dateKey?: string) => {
    if (!currentUser) {
      onRequireAuth();
      return;
    }
    setEditingPost(null);
    setPreviewPlatformIdx(0);
    setFormTitle('');
    setFormHeadline('');
    setFormCaption('');
    setFormCta('');
    setFormDate(dateKey || selectedDayKey);
    setFormTime('18:00');
    setFormPlatforms(['instagram', 'x']);
    setFormFormat('Reels');
    setFormStatus('Draft');
    setFormThumb('');
    setFormMediaType('image');
    setFormAssignee(currentUser.name);
    setRevisionInput('');
    setModalOpen(true);
  };

  const openEditModal = (post: ScheduledPost) => {
    setEditingPost(post);
    setPreviewPlatformIdx(0);
    setFormTitle(post.title);
    setFormHeadline(post.headline || '');
    setFormCaption(post.caption);
    setFormCta(post.cta || '');
    setFormDate(post.date);
    setFormTime(post.time);
    setFormPlatforms(post.platforms);
    setFormFormat(post.format);
    setFormStatus(post.status);
    setFormThumb(post.thumbnail);
    setFormMediaType(post.mediaType);
    setFormAssignee(post.assignee || 'Tim Konten');
    setRevisionInput('');
    setModalOpen(true);
  };

  const toggleFormPlatform = (pid: PlatformId) => {
    setFormPlatforms((prev) => {
      if (prev.includes(pid)) {
        return prev.length > 1 ? prev.filter((p) => p !== pid) : prev;
      }
      return [...prev, pid];
    });
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const payload: ScheduledPost = {
      id: editingPost ? editingPost.id : `post-${Date.now()}`,
      title: formTitle.trim(),
      headline: formHeadline.trim() || formTitle.trim(),
      caption: formCaption.trim() || 'Konten terjadwal dari Post & Plan PUBLIX.',
      cta: formCta.trim(),
      hashtags: editingPost?.hashtags || PLATFORMS[formPlatforms[0]].suggestedHashtags.slice(0, 3),
      platforms: formPlatforms,
      format: formFormat,
      date: formDate,
      time: formTime,
      status: formStatus,
      thumbnail: formThumb,
      mediaType: formMediaType,
      carouselSlides:
        formMediaType === 'carousel'
          ? editingPost?.carouselSlides || [
              formThumb || ASSETS.deskFlatlay,
              ASSETS.productSquare,
              ASSETS.podcastMic,
            ]
          : undefined,
      assignee: formAssignee,
      approvedBy: editingPost?.approvedBy,
      approvedAt: editingPost?.approvedAt,
      revisions: editingPost?.revisions || [],
    };

    if (editingPost) {
      onUpdatePost(payload);
    } else {
      onAddPost(payload);
    }
    setModalOpen(false);
  };

  const handleDropOnDate = (targetDateKey: string) => {
    setDragOverDateKey(null);
    if (!draggedPostId) return;
    const found = posts.find((p) => p.id === draggedPostId);
    if (found && found.date !== targetDateKey) {
      onUpdatePost({ ...found, date: targetDateKey });
    }
    setDraggedPostId(null);
  };

  const handleQuickStatusChange = (post: ScheduledPost, status: ContentStatus) => {
    onUpdatePost({ ...post, status });
  };

  // Approval & Revision Handlers inside open modal
  const liveEditingPost = editingPost
    ? posts.find((p) => p.id === editingPost.id) || editingPost
    : null;

  const handleApprovePost = () => {
    if (!liveEditingPost) return;
    const approver = currentUser?.name || 'Reviewer Workspace';
    const updated: ScheduledPost = {
      ...liveEditingPost,
      status: 'Approved',
      approvedBy: approver,
      approvedAt: 'Baru saja',
    };
    setFormStatus('Approved');
    onUpdatePost(updated);
    setEditingPost(updated);
  };

  const handleAddRevisionNote = () => {
    if (!liveEditingPost || !revisionInput.trim()) return;
    const newNote: RevisionNote = {
      id: `rev-${Date.now()}`,
      author: currentUser?.name || 'Reviewer',
      text: revisionInput.trim(),
      createdAt: 'Baru saja',
      resolved: false,
    };
    const updated: ScheduledPost = {
      ...liveEditingPost,
      status: 'Needs Revision',
      revisions: [newNote, ...liveEditingPost.revisions],
    };
    setFormStatus('Needs Revision');
    setRevisionInput('');
    onUpdatePost(updated);
    setEditingPost(updated);
  };

  const handleToggleRevisionResolved = (revId: string) => {
    if (!liveEditingPost) return;
    const updatedRevs = liveEditingPost.revisions.map((r) =>
      r.id === revId ? { ...r, resolved: !r.resolved } : r
    );
    const allDone = updatedRevs.length > 0 && updatedRevs.every((r) => r.resolved);
    const nextStatus: ContentStatus = allDone ? 'In Review' : liveEditingPost.status;
    const updated: ScheduledPost = {
      ...liveEditingPost,
      status: nextStatus,
      revisions: updatedRevs,
    };
    setFormStatus(nextStatus);
    onUpdatePost(updated);
    setEditingPost(updated);
  };

  const assigneeOptions = useMemo(() => {
    const base = ['Tim Konten', 'Tim Video', 'Tim Copywriter'];
    if (currentUser) base.unshift(currentUser.name);
    teamMembers.forEach((m) => {
      if (!base.includes(m.name)) base.push(m.name);
    });
    return base;
  }, [currentUser, teamMembers]);

  const activePreviewPlatform =
    formPlatforms[previewPlatformIdx % formPlatforms.length] || formPlatforms[0] || 'instagram';

  return (
    <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-10">
      {/* Vibrant Banner Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl border border-[#9BCBF0]/70 bg-gradient-to-r from-[#9BCBF0]/30 via-[#FAF9F7] to-[#F5D76E]/25 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-extrabold text-zinc-600">
            POST &amp; PLAN · Kalender, Approval &amp; Kotak Revisi
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            Atur jadwal, tinjau visual seluler, dan setujui konten.
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Klik gambar konten di tanggal manapun untuk melihat preview seluler, memutar video, atau memberi catatan revisi.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openCreateModal()}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-zinc-950 px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-zinc-800 whitespace-nowrap sm:self-auto"
        >
          <Plus className="h-4 w-4 text-[#F5D76E]" />
          <span>Tambah Jadwal</span>
        </button>
      </div>

      {/* Filters & View Switcher */}
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-white p-4 lg:flex-row lg:items-center publix-shadow">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlatformFilter('all')}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
              platformFilter === 'all'
                ? 'border-zinc-900 bg-zinc-900 text-white'
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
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
                    ? 'border-zinc-900 bg-[#F5D76E]/45 text-zinc-950'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300'
                }`}
              >
                <PlatformIcon platform={pid} size={14} />
                <span>{PLATFORMS[pid].shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter status pengerjaan"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as ContentStatus | 'all')
            }
            className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-800 focus:border-zinc-900 focus:outline-none"
          >
            <option value="all">Semua Status</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-xl bg-zinc-100 p-1">
            {(['month', 'week', 'day'] as CalendarViewMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewMode(mode)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap ${
                  viewMode === mode
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {mode === 'month' ? 'Bulanan' : mode === 'week' ? 'Mingguan' : 'Harian'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calendar Container */}
      <div className="rounded-3xl border border-zinc-200/80 bg-white p-5 sm:p-6 publix-shadow">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold capitalize text-zinc-950">
            {viewMode === 'day'
              ? new Date(`${selectedDayKey}T00:00:00`).toLocaleDateString('id-ID', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
              : getMonthLabel(cursorDate)}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigatePeriod(-1)}
              aria-label="Periode sebelumnya"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                const base = new Date(2026, 11, 9);
                setCursorDate(base);
                setSelectedDayKey('2026-12-09');
              }}
              className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 hover:bg-zinc-50"
            >
              Hari Ini
            </button>
            <button
              type="button"
              onClick={() => navigatePeriod(1)}
              aria-label="Periode berikutnya"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* MONTH VIEW: Image Previews per Date Box + Clickable Items */}
        {viewMode === 'month' && (
          <div className="overflow-x-auto">
            <div className="min-w-[740px]">
              <div className="grid grid-cols-7 border-b border-zinc-200 pb-2 text-center text-xs font-bold text-zinc-500">
                {WEEKDAYS.map((day) => (
                  <div key={day}>{day}</div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-1.5">
                {monthDays.map((cell) => {
                  const dayPosts = postsByDate[cell.key] || [];
                  const isDragTarget = dragOverDateKey === cell.key;
                  const isToday = cell.key === '2026-12-09';

                  return (
                    <div
                      key={cell.key}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (dragOverDateKey !== cell.key) {
                          setDragOverDateKey(cell.key);
                        }
                      }}
                      onDragLeave={() => {
                        if (dragOverDateKey === cell.key) setDragOverDateKey(null);
                      }}
                      onDrop={() => handleDropOnDate(cell.key)}
                      className={`min-h-[132px] rounded-2xl border p-2 transition-colors ${
                        isDragTarget
                          ? 'border-zinc-900 bg-[#9BCBF0]/25'
                          : cell.inMonth
                            ? 'border-zinc-200/80 bg-white'
                            : 'border-zinc-100 bg-zinc-50/70 opacity-60'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDayKey(cell.key);
                            openCreateModal(cell.key);
                          }}
                          className={`flex h-6 w-6 items-center justify-center rounded-lg font-mono-num text-xs font-bold ${
                            isToday
                              ? 'bg-zinc-900 text-white'
                              : 'text-zinc-700 hover:bg-zinc-100'
                          }`}
                          title="Tambah jadwal pada tanggal ini"
                        >
                          {cell.date.getDate()}
                        </button>
                        {dayPosts.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDayKey(cell.key);
                              setViewMode('day');
                            }}
                            className="font-mono-num text-[10px] font-bold text-zinc-500 hover:text-zinc-900"
                          >
                            {dayPosts.length} item
                          </button>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        {dayPosts.map((post) => {
                          const st = STATUS_CONFIG[post.status];
                          const openRevs = post.revisions.filter((r) => !r.resolved).length;
                          return (
                            <button
                              key={post.id}
                              type="button"
                              draggable
                              onDragStart={() => setDraggedPostId(post.id)}
                              onDragEnd={() => {
                                setDraggedPostId(null);
                                setDragOverDateKey(null);
                              }}
                              onClick={() => openEditModal(post)}
                              className="group block w-full overflow-hidden rounded-xl border text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-zinc-900"
                              style={{
                                backgroundColor: st.bg,
                                borderColor: st.border,
                              }}
                            >
                              {/* Thumbnail Image Preview inside Calendar Box */}
                              <div className="relative h-14 w-full overflow-hidden bg-zinc-200">
                                <ResilientImage
                                  src={post.thumbnail}
                                  alt={post.title}
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute top-1 left-1 flex items-center gap-0.5 rounded-md bg-white/95 px-1 py-0.5 shadow-xs">
                                  {post.platforms.slice(0, 2).map((pid) => (
                                    <PlatformIcon key={pid} platform={pid} size={11} />
                                  ))}
                                </div>
                                {post.mediaType === 'video' && (
                                  <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-950/80 text-white">
                                    <Play className="h-2.5 w-2.5 fill-white" />
                                  </span>
                                )}
                                {post.mediaType === 'carousel' && (
                                  <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-950/80 text-white">
                                    <Images className="h-2.5 w-2.5" />
                                  </span>
                                )}
                              </div>

                              <div className="p-1.5">
                                <p
                                  className="truncate text-[10.5px] font-bold leading-tight"
                                  style={{ color: st.text }}
                                >
                                  {post.title}
                                </p>
                                <div className="mt-0.5 flex items-center justify-between text-[9.5px] font-semibold">
                                  <span style={{ color: st.text }}>{post.time}</span>
                                  {openRevs > 0 ? (
                                    <span className="rounded bg-rose-600 px-1 text-[9px] font-bold text-white">
                                      {openRevs} revisi
                                    </span>
                                  ) : (
                                    <span style={{ color: st.text }}>{st.label}</span>
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* WEEK VIEW */}
        {viewMode === 'week' && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-7">
            {weekDays.map((wd) => {
              const dayPosts = postsByDate[wd.key] || [];
              return (
                <div
                  key={wd.key}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverDateKey(wd.key);
                  }}
                  onDragLeave={() => setDragOverDateKey(null)}
                  onDrop={() => handleDropOnDate(wd.key)}
                  className={`min-h-[220px] rounded-2xl border p-3 ${
                    dragOverDateKey === wd.key
                      ? 'border-zinc-900 bg-[#9BCBF0]/25'
                      : 'border-zinc-200/80 bg-zinc-50/50'
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between border-b border-zinc-200/70 pb-2">
                    <span className="text-xs font-bold text-zinc-900">
                      {wd.date.toLocaleDateString('id-ID', {
                        weekday: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => openCreateModal(wd.key)}
                      className="rounded-md p-1 text-zinc-500 hover:bg-zinc-200/70 hover:text-zinc-900"
                      aria-label={`Tambah jadwal ${wd.key}`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {dayPosts.map((post) => {
                      const st = STATUS_CONFIG[post.status];
                      return (
                        <button
                          key={post.id}
                          type="button"
                          draggable
                          onDragStart={() => setDraggedPostId(post.id)}
                          onClick={() => openEditModal(post)}
                          className="block w-full overflow-hidden rounded-xl border border-zinc-200 bg-white text-left publix-shadow hover:border-zinc-400"
                        >
                          <div className="relative h-20 w-full bg-zinc-100">
                            <ResilientImage
                              src={post.thumbnail}
                              alt={post.title}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute top-1.5 left-1.5 flex gap-1 rounded-md bg-white/95 p-1">
                              {post.platforms.map((pid) => (
                                <PlatformIcon key={pid} platform={pid} size={12} />
                              ))}
                            </div>
                          </div>
                          <div className="p-2">
                            <span
                              className="inline-block rounded px-1.5 py-0.5 text-[9.5px] font-bold"
                              style={{ backgroundColor: st.bg, color: st.text }}
                            >
                              {st.label}
                            </span>
                            <p className="mt-1 line-clamp-2 text-xs font-bold text-zinc-900">
                              {post.title}
                            </p>
                            <p className="mt-0.5 font-mono-num text-[10px] text-zinc-500">
                              {post.time} WIB
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* DAY VIEW */}
        {viewMode === 'day' && (
          <div className="space-y-3">
            {filteredPosts.filter((p) => p.date === selectedDayKey).length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center">
                <CalendarIcon className="mx-auto mb-2 h-6 w-6 text-zinc-400" />
                <p className="text-sm font-bold text-zinc-800">
                  Tidak ada konten terjadwal pada tanggal ini
                </p>
                <button
                  type="button"
                  onClick={() => openCreateModal(selectedDayKey)}
                  className="mt-3 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-bold text-white"
                >
                  Tambah Jadwal Sekarang
                </button>
              </div>
            ) : (
              filteredPosts
                .filter((p) => p.date === selectedDayKey)
                .map((post) => {
                  const st = STATUS_CONFIG[post.status];
                  return (
                    <div
                      key={post.id}
                      onClick={() => openEditModal(post)}
                      className="flex cursor-pointer flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3.5">
                        <ResilientImage
                          src={post.thumbnail}
                          alt={post.title}
                          className="h-16 w-16 rounded-xl object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono-num text-xs font-bold text-zinc-900">
                              {post.time} WIB
                            </span>
                            <span
                              className="rounded-md px-2 py-0.5 text-[11px] font-bold"
                              style={{ backgroundColor: st.bg, color: st.text }}
                            >
                              {st.label}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-bold text-zinc-950">
                            {post.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-zinc-600">
                            {post.caption}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {post.platforms.map((pid) => (
                          <PlatformIcon key={pid} platform={pid} size={17} variant="badge" />
                        ))}
                        <span className="rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-bold text-zinc-800">
                          Buka Preview &amp; Revisi
                        </span>
                      </div>
                    </div>
                  );
                })
            )}
          </div>
        )}
      </div>

      {/* Scheduled Content List with Approval & Revision Indicators */}
      <section className="mt-8 rounded-3xl border border-zinc-200/80 bg-white p-6 publix-shadow">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold text-zinc-950">
              Daftar Konten Terjadwal &amp; Status Approval
            </h2>
            <p className="text-xs text-zinc-500">
              Klik judul konten untuk membuka preview seluler, tombol Approve, atau Kotak Revisi
            </p>
          </div>
          <span className="font-mono-num text-xs font-bold text-zinc-600">
            {filteredPosts.length} item
          </span>
        </div>

        <div className="divide-y divide-zinc-100">
          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/70 px-5 py-10 text-center">
              <CalendarIcon className="mx-auto h-6 w-6 text-zinc-400" />
              <p className="mt-2 text-sm font-bold text-zinc-900">
                Belum ada konten terjadwal
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                {currentUser
                  ? 'Klik "Tambah Jadwal" di atas atau pilih tanggal di kalender untuk mulai menjadwalkan konten.'
                  : 'Masuk ke profil Anda terlebih dahulu untuk menambahkan jadwal konten pertama.'}
              </p>
              <button
                type="button"
                onClick={() => (currentUser ? openCreateModal() : onRequireAuth())}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-zinc-800"
              >
                <Plus className="h-3.5 w-3.5 text-[#F5D76E]" />
                <span>{currentUser ? 'Tambah Jadwal' : 'Masuk / Buat Akun'}</span>
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => {
            const st = STATUS_CONFIG[post.status];
            const unresolvedCount = post.revisions.filter((r) => !r.resolved).length;
            return (
              <div
                key={post.id}
                className="flex flex-col justify-between gap-4 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-center"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(post)}
                    className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-1 ring-zinc-200"
                  >
                    <ResilientImage
                      src={post.thumbnail}
                      alt={post.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(post)}
                      className="truncate text-left text-sm font-bold text-zinc-950 hover:underline"
                    >
                      {post.title}
                    </button>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span className="font-mono-num">{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{post.time} WIB</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.format}</span>
                      {unresolvedCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-rose-600">
                            {unresolvedCount} catatan revisi
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    {post.platforms.map((pid) => (
                      <PlatformIcon key={pid} platform={pid} size={16} variant="badge" />
                    ))}
                  </div>

                  <select
                    aria-label={`Ubah status ${post.title}`}
                    value={post.status}
                    onChange={(e) =>
                      handleQuickStatusChange(post, e.target.value as ContentStatus)
                    }
                    className="rounded-xl border px-2.5 py-1.5 text-xs font-bold focus:outline-none"
                    style={{
                      backgroundColor: st.bg,
                      color: st.text,
                      borderColor: st.border,
                    }}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => openEditModal(post)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5D76E]/55 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-[#F5D76E]"
                  >
                    <span>Approval &amp; Revisi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSavePostToBox(post)}
                    title="Simpan ke My Creative Box"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 whitespace-nowrap"
                  >
                    <FolderPlus className="h-3.5 w-3.5" />
                    <span>Simpan ke Box</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeletePost(post.id)}
                    aria-label={`Hapus ${post.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
          )}
        </div>
      </section>

      {/* SCROLLABLE ADD / DETAIL + MOBILE PREVIEW + APPROVAL & REVISION MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/60 p-4"
          onClick={() => setModalOpen(false)}
        >
          <div className="flex min-h-full items-center justify-center py-6">
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 sm:p-7 publix-shadow-elevated"
            >
              {/* Modal Header */}
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-zinc-100 pb-4">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-zinc-950">
                    {liveEditingPost
                      ? `Detail, Approval & Revisi: ${liveEditingPost.title}`
                      : 'Tambah Jadwal Konten Baru'}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {liveEditingPost
                      ? 'Cek tampilan seluler, putar video/carousel, setujui konten, atau tulis catatan revisi.'
                      : 'Atur jadwal tayang multi-platform dan lihat preview selulernya secara langsung.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 text-zinc-500 hover:bg-zinc-50"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                {/* LEFT: LIVE CELLULAR / MOBILE PHONE PREVIEW */}
                <div className="flex flex-col items-center rounded-3xl border border-zinc-200/80 bg-[#FAF9F7] p-4 lg:col-span-5">
                  <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5">
                    {formPlatforms.map((pid, idx) => (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => setPreviewPlatformIdx(idx)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                          activePreviewPlatform === pid
                            ? 'border-zinc-950 bg-[#F5D76E]/60 text-zinc-950'
                            : 'border-zinc-200 bg-white text-zinc-600'
                        }`}
                      >
                        <PlatformIcon platform={pid} size={13} />
                        <span>{PLATFORMS[pid].shortName}</span>
                      </button>
                    ))}
                  </div>

                  <PlatformPreview
                    platform={activePreviewPlatform}
                    format={formFormat}
                    headline={formHeadline || formTitle || ''}
                    caption={formCaption}
                    cta={formCta}
                    hashtags={liveEditingPost?.hashtags || ['#PublixStudio']}
                    mediaUrl={formThumb}
                    mediaType={formMediaType}
                    carouselSlides={
                      formMediaType === 'carousel'
                        ? liveEditingPost?.carouselSlides || [
                            formThumb || ASSETS.deskFlatlay,
                            ASSETS.productSquare,
                            ASSETS.podcastMic,
                          ]
                        : undefined
                    }
                    playable
                    mobileFrame
                    plainEmpty={!formCaption && !formThumb && !formTitle}
                    authorName={currentUser?.name}
                    authorHandle={currentUser?.handle}
                    authorColor={currentUser?.avatarColor}
                  />
                </div>

                {/* RIGHT: SCHEDULE FORM + APPROVAL & REVISION BOX */}
                <div className="space-y-6 lg:col-span-7">
                  {/* APPROVAL & KOTAK REVISI (for existing scheduled posts) */}
                  {liveEditingPost && (
                    <div className="rounded-2xl border border-[#F2B8C6]/80 bg-[#F2B8C6]/15 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="h-4.5 w-4.5 text-zinc-950" />
                          <span className="font-display text-sm font-extrabold text-zinc-950">
                            Approval Konten
                          </span>
                        </div>

                        {liveEditingPost.approvedBy && (
                          <span className="text-[11px] font-bold text-emerald-800">
                            Disetujui oleh {liveEditingPost.approvedBy} ·{' '}
                            {liveEditingPost.approvedAt}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={handleApprovePost}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-zinc-800"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#A7B77B]" />
                          <span>Setujui Konten (Approve)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const updated: ScheduledPost = {
                              ...liveEditingPost,
                              status: 'Needs Revision',
                            };
                            setFormStatus('Needs Revision');
                            onUpdatePost(updated);
                            setEditingPost(updated);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-white px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50"
                        >
                          <AlertTriangle className="h-4 w-4" />
                          <span>Tandai Butuh Revisi</span>
                        </button>
                      </div>

                      {/* Kotak Revisi */}
                      <div className="mt-4 border-t border-zinc-900/10 pt-3.5">
                        <label className="mb-1.5 block text-xs font-extrabold text-zinc-900">
                          Kotak Revisi ({liveEditingPost.revisions.length})
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={revisionInput}
                            onChange={(e) => setRevisionInput(e.target.value)}
                            placeholder="Tulis catatan revisi (misal: perjelas hook atau ubah slide 2)..."
                            className="flex-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleAddRevisionNote}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                          >
                            <MessageSquarePlus className="h-3.5 w-3.5" />
                            <span>Kirim Revisi</span>
                          </button>
                        </div>

                        {liveEditingPost.revisions.length > 0 && (
                          <div className="mt-3 max-h-40 space-y-2 overflow-y-auto pr-1">
                            {liveEditingPost.revisions.map((rev) => (
                              <div
                                key={rev.id}
                                className={`flex items-start justify-between gap-3 rounded-xl border p-2.5 text-xs ${
                                  rev.resolved
                                    ? 'border-emerald-200 bg-emerald-50/70 opacity-75'
                                    : 'border-rose-200 bg-white'
                                }`}
                              >
                                <div className="min-w-0 flex-1">
                                  <p className="text-[11px] font-bold text-zinc-900">
                                    {rev.author} ·{' '}
                                    <span className="font-normal text-zinc-500">
                                      {rev.createdAt}
                                    </span>
                                  </p>
                                  <p
                                    className={`mt-0.5 leading-relaxed ${
                                      rev.resolved
                                        ? 'line-through text-zinc-500'
                                        : 'text-zinc-800'
                                    }`}
                                  >
                                    {rev.text}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleToggleRevisionResolved(rev.id)}
                                  className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-bold ${
                                    rev.resolved
                                      ? 'bg-emerald-600 text-white'
                                      : 'border border-zinc-300 bg-zinc-50 text-zinc-700 hover:bg-zinc-100'
                                  }`}
                                >
                                  {rev.resolved ? 'Selesai' : 'Tandai Selesai'}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* SCHEDULE EDIT / CREATE FORM */}
                  <form onSubmit={handleSaveModal} className="space-y-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-zinc-800">
                          Judul Konten
                        </label>
                        <input
                          type="text"
                          required
                          value={formTitle}
                          onChange={(e) => setFormTitle(e.target.value)}
                          placeholder="Contoh: Tips Produktivitas Mahasiswa"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-zinc-800">
                          Penanggung Jawab (Tim)
                        </label>
                        <select
                          value={formAssignee}
                          onChange={(e) => setFormAssignee(e.target.value)}
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-zinc-900 focus:border-zinc-900 focus:outline-none"
                        >
                          {assigneeOptions.map((name) => (
                            <option key={name} value={name}>
                              {name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-zinc-800">
                          Tanggal
                        </label>
                        <input
                          type="date"
                          value={formDate}
                          onChange={(e) => setFormDate(e.target.value)}
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-semibold text-zinc-900 focus:border-zinc-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-zinc-800">
                          Jam (WIB)
                        </label>
                        <input
                          type="time"
                          value={formTime}
                          onChange={(e) => setFormTime(e.target.value)}
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-semibold text-zinc-900 focus:border-zinc-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-zinc-800">
                          Status
                        </label>
                        <select
                          value={formStatus}
                          onChange={(e) =>
                            setFormStatus(e.target.value as ContentStatus)
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-semibold text-zinc-900 focus:border-zinc-900 focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-zinc-800">
                          Tipe Media
                        </label>
                        <select
                          value={formMediaType}
                          onChange={(e) =>
                            setFormMediaType(e.target.value as MediaType)
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-semibold text-zinc-900 focus:border-zinc-900 focus:outline-none"
                        >
                          <option value="image">Gambar</option>
                          <option value="video">Video (Playable)</option>
                          <option value="carousel">Carousel Slide</option>
                          <option value="text">Teks Saja</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-xs font-bold text-zinc-800">
                        Platform Publikasi (bisa lebih dari satu)
                      </span>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                        {PLATFORM_ORDER.map((pid) => {
                          const active = formPlatforms.includes(pid);
                          return (
                            <button
                              key={pid}
                              type="button"
                              onClick={() => toggleFormPlatform(pid)}
                              className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-xs font-semibold ${
                                active
                                  ? 'border-zinc-900 bg-[#F5D76E]/45 text-zinc-950'
                                  : 'border-zinc-200 bg-white text-zinc-600'
                              }`}
                            >
                              <PlatformIcon platform={pid} size={14} />
                              <span>{PLATFORMS[pid].shortName}</span>
                              {active && <Check className="h-3 w-3 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-zinc-800">
                          Format Utama
                        </label>
                        <select
                          value={formFormat}
                          onChange={(e) =>
                            setFormFormat(e.target.value as PlatformFormat)
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-semibold text-zinc-900 focus:border-zinc-900 focus:outline-none"
                        >
                          <option value="Reels">Reels</option>
                          <option value="Feed">Feed</option>
                          <option value="Story">Story</option>
                          <option value="TikTok Video">TikTok Video</option>
                          <option value="Facebook Post">Facebook Post</option>
                          <option value="X Post">X Post</option>
                          <option value="LinkedIn Post">LinkedIn Post</option>
                          <option value="YouTube Video">YouTube Video</option>
                          <option value="YouTube Shorts">YouTube Shorts</option>
                        </select>
                      </div>

                      <div>
                        <span className="mb-1 block text-xs font-bold text-zinc-800">
                          Pilih Visual Thumbnail
                        </span>
                        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                          {THUMB_PRESETS.map((preset) => (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => {
                                setFormThumb(preset.url);
                                setFormMediaType(preset.mediaType);
                              }}
                              className={`shrink-0 rounded-lg border p-1 ${
                                formThumb === preset.url
                                  ? 'border-zinc-900 bg-[#9BCBF0]/40'
                                  : 'border-zinc-200'
                              }`}
                              title={preset.label}
                            >
                              <ResilientImage
                                src={preset.url}
                                alt={preset.label}
                                className="h-7 w-7 rounded object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-zinc-800">
                        Caption Konten
                      </label>
                      <textarea
                        rows={3}
                        value={formCaption}
                        onChange={(e) => setFormCaption(e.target.value)}
                        placeholder="Tulis atau edit caption konten..."
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs leading-relaxed text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2 border-t border-zinc-100 pt-3">
                      <button
                        type="button"
                        onClick={() => setModalOpen(false)}
                        className="rounded-xl border border-zinc-200 px-4 py-2 text-xs font-bold text-zinc-700 hover:bg-zinc-50"
                      >
                        Tutup
                      </button>
                      <button
                        type="submit"
                        className="rounded-xl bg-zinc-950 px-5 py-2 text-xs font-bold text-white hover:bg-zinc-800"
                      >
                        {liveEditingPost ? 'Simpan Perubahan' : 'Tambahkan ke Kalender'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
