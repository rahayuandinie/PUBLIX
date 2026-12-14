export type PlatformId =
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'x'
  | 'linkedin'
  | 'youtube';

export type PlatformFormat =
  | 'Feed'
  | 'Story'
  | 'Reels'
  | 'TikTok Video'
  | 'Facebook Post'
  | 'X Post'
  | 'X Thread'
  | 'LinkedIn Post'
  | 'YouTube Video'
  | 'YouTube Shorts';

export type ContentStatus =
  | 'Draft'
  | 'In Review'
  | 'Needs Revision'
  | 'Approved'
  | 'Scheduled'
  | 'Published';

export type AppSection =
  | 'hero'
  | 'dashboard'
  | 'idea-pop'
  | 'magic-studio'
  | 'post-plan'
  | 'creative-box';

export type MediaType = 'image' | 'video' | 'carousel' | 'text';

export type TeamRole = 'Owner' | 'Admin' | 'Editor' | 'Reviewer';

export interface UserAccount {
  id: string;
  name: string;
  handle: string;
  email: string;
  role: string;
  avatarColor: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  addedAt: string;
}

export interface RevisionNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
  resolved: boolean;
}

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  audience: string;
  format: string;
  platforms: PlatformId[];
  hook: string;
  theme?: string;
  goal?: string;
  style?: string;
  saved?: boolean;
  createdAt: string;
}

export interface StudioDraft {
  id?: string;
  idea: string;
  headline: string;
  caption: string;
  cta: string;
  hashtags: string[];
  platform: PlatformId;
  format: PlatformFormat;
  tone: string;
  mediaUrl: string;
  mediaType: MediaType;
  carouselSlides?: string[];
  mediaName?: string;
}

export interface ScheduledPost {
  id: string;
  title: string;
  caption: string;
  headline?: string;
  cta?: string;
  hashtags?: string[];
  platforms: PlatformId[];
  format: PlatformFormat;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: ContentStatus;
  thumbnail: string;
  mediaType: MediaType;
  carouselSlides?: string[];
  assignee: string;
  approvedBy?: string;
  approvedAt?: string;
  revisions: RevisionNote[];
}

export type CreativeCategory =
  | 'Poster & Foto'
  | 'Video & Reels'
  | 'Caption & Thread'
  | 'YouTube & Shorts';

export interface CreativeAsset {
  id: string;
  title: string;
  category: CreativeCategory;
  formatLabel: string;
  platform: PlatformId;
  platformFormat: PlatformFormat;
  caption: string;
  headline?: string;
  cta?: string;
  hashtags: string[];
  thumbnail: string;
  mediaType: MediaType;
  carouselSlides?: string[];
  aspectVariant: 'tall' | 'square' | 'wide';
  duration?: string;
  viewsLabel?: string;
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  text: string;
  timeAgo: string;
  platform?: PlatformId;
  type: 'publish' | 'idea' | 'approval' | 'schedule' | 'box' | 'revision';
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  read: boolean;
  targetSection: AppSection;
  targetPostId?: string;
  targetAssetId?: string;
  platform?: PlatformId;
}
