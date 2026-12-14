import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { AuthTeamModal } from './components/AuthTeamModal';
import { CreativeBoxView } from './components/CreativeBoxView';
import { DashboardView } from './components/DashboardView';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IdeaPopView } from './components/IdeaPopView';
import { MagicStudioView } from './components/MagicStudioView';
import { Navbar } from './components/Navbar';
import { PostPlanView } from './components/PostPlanView';
import { PLATFORMS, TONE_OPTIONS } from './config/platforms';
import {
  ActivityItem,
  AppSection,
  ContentIdea,
  CreativeAsset,
  CreativeCategory,
  NotificationItem,
  PlatformId,
  ScheduledPost,
  StudioDraft,
  TeamMember,
  TeamRole,
  UserAccount,
} from './types/publix';

interface UserWorkspaceData {
  teamMembers: TeamMember[];
  ideas: ContentIdea[];
  scheduledPosts: ScheduledPost[];
  creativeAssets: CreativeAsset[];
  activities: ActivityItem[];
  notifications: NotificationItem[];
}

const EMPTY_WORKSPACE: UserWorkspaceData = {
  teamMembers: [],
  ideas: [],
  scheduledPosts: [],
  creativeAssets: [],
  activities: [],
  notifications: [],
};

const EMPTY_STUDIO_DRAFT: StudioDraft = {
  idea: '',
  headline: '',
  caption: '',
  cta: '',
  hashtags: [],
  platform: 'instagram',
  format: 'Reels',
  tone: TONE_OPTIONS[0],
  mediaUrl: '',
  mediaType: 'image',
  mediaName: '',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadUserWorkspace(userId: string | null): UserWorkspaceData {
  if (!userId) return EMPTY_WORKSPACE;
  return loadStored<UserWorkspaceData>(`publix_ws_v3_${userId}`, EMPTY_WORKSPACE);
}

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('hero');

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    loadStored<UserAccount | null>('publix_current_user_v1', null)
  );
  const [savedAccounts, setSavedAccounts] = useState<UserAccount[]>(() =>
    loadStored<UserAccount[]>('publix_accounts_v1', [])
  );

  // Completely plain / empty before login; loads only user's own created data after login
  const initialWs = loadUserWorkspace(currentUser?.id ?? null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialWs.teamMembers);
  const [ideas, setIdeas] = useState<ContentIdea[]>(initialWs.ideas);
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(
    initialWs.scheduledPosts
  );
  const [creativeAssets, setCreativeAssets] = useState<CreativeAsset[]>(
    initialWs.creativeAssets
  );
  const [activities, setActivities] = useState<ActivityItem[]>(initialWs.activities);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initialWs.notifications
  );

  const [plannerFilter, setPlannerFilter] = useState<PlatformId | 'all'>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [openPostId, setOpenPostId] = useState<string | null>(null);
  const [openAssetId, setOpenAssetId] = useState<string | null>(null);

  const [studioDraft, setStudioDraft] = useState<StudioDraft>(EMPTY_STUDIO_DRAFT);

  useEffect(() => {
    try {
      window.localStorage.setItem('publix_current_user_v1', JSON.stringify(currentUser));
      window.localStorage.setItem('publix_accounts_v1', JSON.stringify(savedAccounts));

      if (currentUser) {
        const ws: UserWorkspaceData = {
          teamMembers,
          ideas,
          scheduledPosts,
          creativeAssets,
          activities,
          notifications,
        };
        window.localStorage.setItem(
          `publix_ws_v3_${currentUser.id}`,
          JSON.stringify(ws)
        );
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [
    currentUser,
    savedAccounts,
    teamMembers,
    ideas,
    scheduledPosts,
    creativeAssets,
    activities,
    notifications,
  ]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  const navigateTo = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const requireAuth = () => {
    setAuthModalOpen(true);
    showToast('Masuk atau buat akun terlebih dahulu untuk menambahkan konten.');
  };

  const applyWorkspace = (ws: UserWorkspaceData) => {
    setTeamMembers(ws.teamMembers);
    setIdeas(ws.ideas);
    setScheduledPosts(ws.scheduledPosts);
    setCreativeAssets(ws.creativeAssets);
    setActivities(ws.activities);
    setNotifications(ws.notifications);
  };

  const pushActivity = (
    text: string,
    type: ActivityItem['type'],
    platform?: PlatformId
  ) => {
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        text,
        timeAgo: 'Baru saja',
        platform,
        type,
      },
      ...prev.slice(0, 9),
    ]);
  };

  const pushNotification = (notif: Omit<NotificationItem, 'id' | 'read' | 'timeAgo'>) => {
    setNotifications((prev) => [
      {
        ...notif,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timeAgo: 'Baru saja',
        read: false,
      },
      ...prev.slice(0, 14),
    ]);
  };

  // ACCOUNT & TEAM HANDLERS
  const handleRegisterAccount = (account: UserAccount) => {
    setSavedAccounts((prev) => {
      const exists = prev.some(
        (acc) =>
          acc.email.toLowerCase() === account.email.toLowerCase() ||
          acc.handle.toLowerCase() === account.handle.toLowerCase()
      );
      return exists ? prev : [account, ...prev];
    });
    setCurrentUser(account);
    applyWorkspace(EMPTY_WORKSPACE);
    setStudioDraft(EMPTY_STUDIO_DRAFT);
    showToast(`Selamat datang, ${account.name}! Workspace siap Anda isi.`);
  };

  const handleLoginAccount = (emailOrHandle: string): boolean => {
    const cleaned = emailOrHandle.trim().toLowerCase().replace(/^@/, '');
    const found = savedAccounts.find(
      (acc) =>
        acc.email.toLowerCase() === cleaned ||
        acc.handle.replace(/^@/, '').toLowerCase() === cleaned
    );
    if (!found) return false;
    setCurrentUser(found);
    applyWorkspace(loadUserWorkspace(found.id));
    setStudioDraft(EMPTY_STUDIO_DRAFT);
    showToast(`Masuk sebagai ${found.name}`);
    return true;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    applyWorkspace(EMPTY_WORKSPACE);
    setStudioDraft(EMPTY_STUDIO_DRAFT);
    setOpenPostId(null);
    setOpenAssetId(null);
    showToast('Anda telah keluar. Beranda dan dashboard kembali polos.');
  };

  const handleAddTeamMember = (member: TeamMember) => {
    if (!currentUser) return;
    setTeamMembers((prev) => [member, ...prev]);
    pushActivity(
      `${member.name} (${member.role}) ditambahkan ke akses tim PUBLIX`,
      'approval'
    );
    showToast(`${member.name} ditambahkan ke tim!`);
  };

  const handleUpdateMemberRole = (memberId: string, role: TeamRole) => {
    setTeamMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role } : m))
    );
    showToast('Peran anggota tim diperbarui');
  };

  const handleRemoveTeamMember = (memberId: string) => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== memberId));
    showToast('Akses anggota tim dihapus');
  };

  // IDEA POP HANDLERS
  const handleAddGeneratedIdeas = (newIdeas: ContentIdea[]) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    setIdeas((prev) => [...newIdeas, ...prev]);
    pushActivity(
      `${newIdeas.length} kartu ide baru dibuat di IDEA POP`,
      'idea',
      newIdeas[0]?.platforms[0]
    );
  };

  const handleToggleSaveIdea = (ideaId: string) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    setIdeas((prev) =>
      prev.map((item) =>
        item.id === ideaId ? { ...item, saved: !item.saved } : item
      )
    );
  };

  const handleDevelopIdea = (idea: ContentIdea) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    const primaryPlatform = idea.platforms[0] || 'instagram';
    const platformCfg = PLATFORMS[primaryPlatform];
    setStudioDraft((prev) => ({
      ...prev,
      idea: idea.title,
      headline: idea.title,
      caption: idea.hook ? `${idea.hook}\n\n${idea.description}` : idea.description,
      platform: primaryPlatform,
      format: platformCfg.defaultFormat,
      hashtags: platformCfg.suggestedHashtags.slice(0, 3),
    }));
    navigateTo('magic-studio');
    showToast(`Ide "${idea.title}" siap dikembangkan di Magic Studio`);
  };

  // MAGIC STUDIO HANDLERS
  const handleScheduleFromStudio = (draft: StudioDraft) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    const newPost: ScheduledPost = {
      id: `post-${Date.now()}`,
      title: draft.headline.trim() || draft.idea.slice(0, 48) || 'Konten Baru',
      headline: draft.headline,
      caption: draft.caption,
      cta: draft.cta,
      hashtags: draft.hashtags,
      platforms: [draft.platform],
      format: draft.format,
      date: '2026-12-12',
      time: '18:00',
      status: 'Scheduled',
      thumbnail: draft.mediaUrl,
      mediaType: draft.mediaType,
      carouselSlides: draft.carouselSlides,
      assignee: currentUser.name,
      revisions: [],
    };
    setScheduledPosts((prev) => [newPost, ...prev]);
    setOpenPostId(newPost.id);
    pushActivity(
      `Konten "${newPost.title}" dijadwalkan di ${PLATFORMS[draft.platform].name}`,
      'schedule',
      draft.platform
    );
    pushNotification({
      title: `Jadwal Baru: ${newPost.title}`,
      detail: `${PLATFORMS[draft.platform].name} · ${newPost.date} ${newPost.time} WIB`,
      targetSection: 'post-plan',
      targetPostId: newPost.id,
      platform: draft.platform,
    });
    navigateTo('post-plan');
    showToast('Konten berhasil dijadwalkan di Post & Plan!');
  };

  const handleSaveToCreativeBox = (draft: StudioDraft) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    const category: CreativeCategory =
      draft.platform === 'youtube'
        ? 'YouTube & Shorts'
        : draft.platform === 'x'
          ? 'Caption & Thread'
          : draft.mediaType === 'video'
            ? 'Video & Reels'
            : 'Poster & Foto';

    const newAsset: CreativeAsset = {
      id: `box-${Date.now()}`,
      title: draft.headline.trim() || draft.idea.slice(0, 46) || 'Karya Baru PUBLIX',
      category,
      formatLabel: `${draft.format} · Baru`,
      platform: draft.platform,
      platformFormat: draft.format,
      headline: draft.headline,
      caption: draft.caption,
      cta: draft.cta,
      hashtags: draft.hashtags,
      thumbnail: draft.mediaUrl,
      mediaType: draft.mediaType,
      carouselSlides: draft.carouselSlides,
      aspectVariant:
        draft.platform === 'youtube' && draft.format === 'YouTube Video'
          ? 'wide'
          : draft.mediaType === 'video'
            ? 'tall'
            : 'square',
      duration: draft.mediaType === 'video' ? '0:45' : undefined,
      viewsLabel: 'Siap tayang',
      createdAt: 'Baru saja',
    };

    setCreativeAssets((prev) => [newAsset, ...prev]);
    pushActivity(
      `Karya "${newAsset.title}" disimpan ke My Creative Box`,
      'box',
      draft.platform
    );
    pushNotification({
      title: `Aset Disimpan: ${newAsset.title}`,
      detail: `Tersedia di My Creative Box (${newAsset.formatLabel})`,
      targetSection: 'creative-box',
      targetAssetId: newAsset.id,
      platform: draft.platform,
    });
    navigateTo('creative-box');
    showToast('Karya berhasil disimpan ke My Creative Box!');
  };

  // POST & PLAN HANDLERS
  const handleAddPost = (post: ScheduledPost) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    setScheduledPosts((prev) => [post, ...prev]);
    pushActivity(
      `Jadwal baru "${post.title}" ditambahkan untuk ${post.date}`,
      'schedule',
      post.platforms[0]
    );
    pushNotification({
      title: `Pengingat Jadwal: ${post.title}`,
      detail: `Tayang ${post.date} pukul ${post.time} WIB (${post.format})`,
      targetSection: 'post-plan',
      targetPostId: post.id,
      platform: post.platforms[0],
    });
    showToast('Jadwal baru berhasil ditambahkan!');
  };

  const handleUpdatePost = (updated: ScheduledPost) => {
    const previous = scheduledPosts.find((p) => p.id === updated.id);
    setScheduledPosts((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );

    if (previous && previous.status !== updated.status) {
      if (updated.status === 'Approved') {
        pushActivity(
          `Konten "${updated.title}" telah disetujui (${updated.approvedBy || 'Tim'})`,
          'approval',
          updated.platforms[0]
        );
        pushNotification({
          title: `Konten Disetujui: ${updated.title}`,
          detail: `Siap dijadwalkan untuk ${updated.date} ${updated.time} WIB`,
          targetSection: 'post-plan',
          targetPostId: updated.id,
          platform: updated.platforms[0],
        });
      } else if (updated.status === 'Needs Revision') {
        pushActivity(
          `Konten "${updated.title}" ditandai butuh revisi`,
          'revision',
          updated.platforms[0]
        );
        pushNotification({
          title: `Butuh Revisi: ${updated.title}`,
          detail: 'Klik untuk membuka kotak revisi dan preview seluler.',
          targetSection: 'post-plan',
          targetPostId: updated.id,
          platform: updated.platforms[0],
        });
      }
    } else if (previous && updated.revisions.length > previous.revisions.length) {
      pushActivity(
        `Catatan revisi baru ditambahkan pada "${updated.title}"`,
        'revision',
        updated.platforms[0]
      );
      pushNotification({
        title: `Catatan Revisi Baru: ${updated.title}`,
        detail: updated.revisions[0]?.text || 'Cek kotak revisi konten.',
        targetSection: 'post-plan',
        targetPostId: updated.id,
        platform: updated.platforms[0],
      });
    }

    showToast(`Status, approval & revisi "${updated.title}" diperbarui`);
  };

  const handleDeletePost = (postId: string) => {
    setScheduledPosts((prev) => prev.filter((p) => p.id !== postId));
    setNotifications((prev) => prev.filter((n) => n.targetPostId !== postId));
    showToast('Jadwal konten dihapus');
  };

  const handleSavePostToBox = (post: ScheduledPost) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    const primaryPlatform = post.platforms[0] || 'instagram';
    const category: CreativeCategory =
      primaryPlatform === 'youtube'
        ? 'YouTube & Shorts'
        : primaryPlatform === 'x'
          ? 'Caption & Thread'
          : post.mediaType === 'video'
            ? 'Video & Reels'
            : 'Poster & Foto';

    const newAsset: CreativeAsset = {
      id: `box-${Date.now()}`,
      title: post.title,
      category,
      formatLabel: `${post.format} · ${post.status}`,
      platform: primaryPlatform,
      platformFormat: post.format,
      headline: post.headline || post.title,
      caption: post.caption,
      cta: post.cta,
      hashtags:
        post.hashtags && post.hashtags.length > 0
          ? post.hashtags
          : PLATFORMS[primaryPlatform].suggestedHashtags.slice(0, 3),
      thumbnail: post.thumbnail,
      mediaType: post.mediaType,
      carouselSlides: post.carouselSlides,
      aspectVariant:
        primaryPlatform === 'youtube' && post.format === 'YouTube Video'
          ? 'wide'
          : post.mediaType === 'video'
            ? 'tall'
            : 'square',
      duration: post.mediaType === 'video' ? '0:45' : undefined,
      viewsLabel: 'Dari Post & Plan',
      createdAt: post.date,
    };

    setCreativeAssets((prev) => [newAsset, ...prev]);
    pushActivity(`"${post.title}" diarsipkan ke My Creative Box`, 'box', primaryPlatform);
    showToast(`"${post.title}" disimpan ke My Creative Box!`);
  };

  // CREATIVE BOX HANDLERS
  const handleEditAssetInStudio = (asset: CreativeAsset) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    setStudioDraft({
      id: asset.id,
      idea: asset.title,
      headline: asset.headline || asset.title,
      caption: asset.caption,
      cta: asset.cta || '',
      hashtags: asset.hashtags,
      platform: asset.platform,
      format: asset.platformFormat,
      tone: TONE_OPTIONS[0],
      mediaUrl: asset.thumbnail,
      mediaType: asset.mediaType,
      carouselSlides: asset.carouselSlides,
      mediaName: asset.title,
    });
    navigateTo('magic-studio');
  };

  const handleScheduleAsset = (asset: CreativeAsset) => {
    if (!currentUser) {
      requireAuth();
      return;
    }
    const newPost: ScheduledPost = {
      id: `post-${Date.now()}`,
      title: asset.title,
      headline: asset.headline,
      caption: asset.caption,
      cta: asset.cta,
      hashtags: asset.hashtags,
      platforms: [asset.platform],
      format: asset.platformFormat,
      date: '2026-12-16',
      time: '18:00',
      status: 'Scheduled',
      thumbnail: asset.thumbnail,
      mediaType: asset.mediaType,
      carouselSlides: asset.carouselSlides,
      assignee: currentUser.name,
      revisions: [],
    };
    setScheduledPosts((prev) => [newPost, ...prev]);
    setOpenPostId(newPost.id);
    navigateTo('post-plan');
    showToast(`"${asset.title}" dijadwalkan di Post & Plan!`);
  };

  const handleSelectNotification = (notif: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    if (notif.targetPostId) {
      setOpenPostId(notif.targetPostId);
      setOpenAssetId(null);
    } else if (notif.targetAssetId) {
      setOpenAssetId(notif.targetAssetId);
      setOpenPostId(null);
    }
    navigateTo(notif.targetSection);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF9F7] text-zinc-900">
        <Navbar
          activeSection={activeSection}
          onNavigate={navigateTo}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onSelectNotification={handleSelectNotification}
          currentUser={currentUser}
          teamCount={teamMembers.length}
          onOpenAuthModal={() => setAuthModalOpen(true)}
        />

        <main className="flex-1">
          {activeSection === 'hero' && (
            <HeroSection
              currentUser={currentUser}
              scheduledPosts={scheduledPosts}
              ideasCount={ideas.length}
              onStartCreating={() => navigateTo('dashboard')}
              onExploreWorkspace={() => navigateTo('magic-studio')}
              onJumpToSection={navigateTo}
            />
          )}

          {activeSection === 'dashboard' && (
            <DashboardView
              scheduledPosts={scheduledPosts}
              ideas={ideas}
              creativeAssets={creativeAssets}
              activities={activities}
              currentUser={currentUser}
              teamMembers={teamMembers}
              onOpenAuthModal={() => setAuthModalOpen(true)}
              onNavigate={navigateTo}
              onFilterPlatformInPlanner={(platform) => {
                setPlannerFilter(platform);
                navigateTo('post-plan');
              }}
              onOpenPostDetail={(postId) => {
                setOpenPostId(postId);
                navigateTo('post-plan');
              }}
            />
          )}

          {activeSection === 'idea-pop' && (
            <IdeaPopView
              ideas={ideas}
              currentUser={currentUser}
              onRequireAuth={requireAuth}
              onAddGeneratedIdeas={handleAddGeneratedIdeas}
              onToggleSaveIdea={handleToggleSaveIdea}
              onDevelopIdea={handleDevelopIdea}
            />
          )}

          {activeSection === 'magic-studio' && (
            <MagicStudioView
              draft={studioDraft}
              currentUser={currentUser}
              onRequireAuth={requireAuth}
              onUpdateDraft={setStudioDraft}
              onScheduleFromStudio={handleScheduleFromStudio}
              onSaveToCreativeBox={handleSaveToCreativeBox}
            />
          )}

          {activeSection === 'post-plan' && (
            <PostPlanView
              posts={scheduledPosts}
              initialPlatformFilter={plannerFilter}
              openPostId={openPostId}
              onClearOpenPost={() => setOpenPostId(null)}
              currentUser={currentUser}
              teamMembers={teamMembers}
              onRequireAuth={requireAuth}
              onAddPost={handleAddPost}
              onUpdatePost={handleUpdatePost}
              onDeletePost={handleDeletePost}
              onSavePostToBox={handleSavePostToBox}
            />
          )}

          {activeSection === 'creative-box' && (
            <CreativeBoxView
              assets={creativeAssets}
              openAssetId={openAssetId}
              onClearOpenAsset={() => setOpenAssetId(null)}
              currentUser={currentUser}
              onRequireAuth={requireAuth}
              onEditInStudio={handleEditAssetInStudio}
              onScheduleAsset={handleScheduleAsset}
            />
          )}
        </main>

        <Footer onNavigate={navigateTo} />

        <AuthTeamModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          currentUser={currentUser}
          savedAccounts={savedAccounts}
          teamMembers={teamMembers}
          onRegisterAccount={handleRegisterAccount}
          onLoginAccount={handleLoginAccount}
          onLogout={handleLogout}
          onAddTeamMember={handleAddTeamMember}
          onUpdateMemberRole={handleUpdateMemberRole}
          onRemoveTeamMember={handleRemoveTeamMember}
        />

        {/* Toast Feedback */}
        {toastMsg && (
          <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-950 px-4 py-3 text-xs font-semibold text-white publix-shadow-elevated">
            <CheckCircle2 className="h-4 w-4 text-[#A7B77B]" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
