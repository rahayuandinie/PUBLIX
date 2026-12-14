import { ContentStatus, PlatformFormat, PlatformId } from '../types/publix';

export interface PlatformConfig {
  id: PlatformId;
  name: string;
  shortName: string;
  brandColor: string;
  softBg: string;
  softBorder: string;
  formats: PlatformFormat[];
  defaultFormat: PlatformFormat;
  maxChars: number | null;
  idealCaptionRange: string;
  aspectLabel: string;
  suggestedHashtags: string[];
  formatRuleTip: string;
}

export const PLATFORMS: Record<PlatformId, PlatformConfig> = {
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    shortName: 'IG',
    brandColor: '#E1306C',
    softBg: 'rgba(225, 48, 108, 0.08)',
    softBorder: 'rgba(225, 48, 108, 0.22)',
    formats: ['Feed', 'Story', 'Reels'],
    defaultFormat: 'Reels',
    maxChars: 2200,
    idealCaptionRange: '125–220 karakter (hook di baris pertama)',
    aspectLabel: '1:1 / 4:5 / 9:16',
    suggestedHashtags: ['#CreativeWorkflow', '#ContentCreatorID', '#ReelsTips', '#PublixStudio'],
    formatRuleTip: 'Pastikan 125 karakter pertama langsung memancing rasa penasaran sebelum tombol "...more".',
  },
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    shortName: 'TikTok',
    brandColor: '#000000',
    softBg: 'rgba(0, 0, 0, 0.06)',
    softBorder: 'rgba(0, 0, 0, 0.16)',
    formats: ['TikTok Video'],
    defaultFormat: 'TikTok Video',
    maxChars: 2200,
    idealCaptionRange: '80–150 karakter + 3 kata kunci niche',
    aspectLabel: '9:16 Vertikal',
    suggestedHashtags: ['#TikTokBelajar', '#FYPIndonesia', '#CreatorTips', '#ProductivityHack'],
    formatRuleTip: 'Gunakan hook visual 2 detik pertama dan teks on-screen singkat agar mudah dibaca.',
  },
  facebook: {
    id: 'facebook',
    name: 'Facebook',
    shortName: 'FB',
    brandColor: '#1877F2',
    softBg: 'rgba(24, 119, 242, 0.08)',
    softBorder: 'rgba(24, 119, 242, 0.24)',
    formats: ['Facebook Post'],
    defaultFormat: 'Facebook Post',
    maxChars: 63206,
    idealCaptionRange: '100–250 karakter + pertanyaan diskusi',
    aspectLabel: '1.91:1 / 4:5',
    suggestedHashtags: ['#KomunitasKreator', '#DiskusiDigital', '#TipsHarian', '#PublixCommunity'],
    formatRuleTip: 'Akhiri caption dengan pertanyaan terbuka untuk memicu komentar dan share di grup komunitas.',
  },
  x: {
    id: 'x',
    name: 'X (Twitter)',
    shortName: 'X',
    brandColor: '#000000',
    softBg: 'rgba(0, 0, 0, 0.06)',
    softBorder: 'rgba(0, 0, 0, 0.18)',
    formats: ['X Post', 'X Thread'],
    defaultFormat: 'X Post',
    maxChars: 280,
    idealCaptionRange: 'Maksimal 280 karakter (ideal 180–240)',
    aspectLabel: '16:9 / 1:1',
    suggestedHashtags: ['#BuildInPublic', '#CreatorNotes', '#ThreadID'],
    formatRuleTip: 'Batas ketat 280 karakter per post. Tulis ringkas, tajam, dan sisakan ruang untuk 1–2 tagar.',
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    shortName: 'LinkedIn',
    brandColor: '#0A66C2',
    softBg: 'rgba(10, 102, 194, 0.08)',
    softBorder: 'rgba(10, 102, 194, 0.24)',
    formats: ['LinkedIn Post'],
    defaultFormat: 'LinkedIn Post',
    maxChars: 3000,
    idealCaptionRange: '300–900 karakter dengan spasi antar paragraf',
    aspectLabel: '1.91:1 / 4:5',
    suggestedHashtags: ['#PersonalBranding', '#ContentStrategy', '#CareerGrowth', '#CreativeLeadership'],
    formatRuleTip: 'Gunakan 2–3 baris pembuka yang kuat sebelum "...see more", lalu pecah poin jadi paragraf pendek.',
  },
  youtube: {
    id: 'youtube',
    name: 'YouTube',
    shortName: 'YT',
    brandColor: '#FF0000',
    softBg: 'rgba(255, 0, 0, 0.08)',
    softBorder: 'rgba(255, 0, 0, 0.22)',
    formats: ['YouTube Video', 'YouTube Shorts'],
    defaultFormat: 'YouTube Video',
    maxChars: 5000,
    idealCaptionRange: 'Judul <= 65 karakter · Deskripsi 200–500 karakter',
    aspectLabel: '16:9 Video / 9:16 Shorts',
    suggestedHashtags: ['#YouTubeID', '#Shorts', '#CreatorWorkflow', '#DeepDive'],
    formatRuleTip: 'Pastikan judul thumbnail kontras dan deskripsi memuat ringkasan 2 baris pertama untuk SEO.',
  },
};

export const PLATFORM_ORDER: PlatformId[] = [
  'instagram',
  'tiktok',
  'facebook',
  'x',
  'linkedin',
  'youtube',
];

export const STATUS_CONFIG: Record<
  ContentStatus,
  {
    label: string;
    bg: string;
    text: string;
    border: string;
    accent: string;
  }
> = {
  Draft: {
    label: 'Draft',
    bg: '#F4F4F5',
    text: '#3F3F46',
    border: '#E4E4E7',
    accent: '#71717A',
  },
  'In Review': {
    label: 'In Review',
    bg: '#FEF3C7',
    text: '#92400E',
    border: '#FDE68A',
    accent: '#D97706',
  },
  'Needs Revision': {
    label: 'Needs Revision',
    bg: '#FFE4E6',
    text: '#9F1239',
    border: '#FECDD3',
    accent: '#E11D48',
  },
  Approved: {
    label: 'Approved',
    bg: '#ECFCCB',
    text: '#3F6212',
    border: '#D9F99D',
    accent: '#65A30D',
  },
  Scheduled: {
    label: 'Scheduled',
    bg: '#E0F2FE',
    text: '#075985',
    border: '#BAE6FD',
    accent: '#0284C7',
  },
  Published: {
    label: 'Published',
    bg: '#FCE7F3',
    text: '#9D174D',
    border: '#FBCFE8',
    accent: '#DB2777',
  },
};

export const TONE_OPTIONS = [
  'Playful & Hangat',
  'Profesional & Insightful',
  'Ringkas & Punchy',
  'Storytelling Emosional',
  'Edukatif & Praktis',
];

export const STYLE_OPTIONS = [
  'Edukatif & Step-by-Step',
  'Behind The Scenes',
  'Storytelling & Personal',
  'Review & Perbandingan',
  'Diskusi & Opini Tajam',
];
