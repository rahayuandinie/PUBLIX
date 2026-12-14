import {
  ActivityItem,
  ContentIdea,
  CreativeAsset,
  NotificationItem,
  PlatformId,
  ScheduledPost,
} from '../types/publix';

export const ASSETS = {
  avatar: '/src/assets/images/creator_avatar_1796802798552.jpg',
  deskFlatlay: '/src/assets/images/creative_desk_flatlay_1796802798575.jpg',
  verticalReel: '/src/assets/images/vertical_creator_reel_1796802799037.jpg',
  podcastMic: '/src/assets/images/editorial_podcast_mic_1796802800053.jpg',
  productSquare: '/src/assets/images/product_lifestyle_square_1796802800042.jpg',
  youtubeDesk: '/src/assets/images/youtube_desk_setup_1796802800507.jpg',
};

export const INITIAL_IDEAS: ContentIdea[] = [
  {
    id: 'idea-1',
    title: 'Tips Produktivitas Mahasiswa & Kreator Sibuk',
    description:
      'Bongkar sistem time-blocking 3 jam sehari untuk riset ide, produksi visual, dan batching konten seminggu penuh tanpa burnout.',
    audience: 'Mahasiswa & Kreator Pemula (18–25 th)',
    format: 'Instagram Reels (45 dtk) + TikTok Video',
    platforms: ['instagram', 'tiktok'],
    hook: 'Stop bikin konten tiap hari dadakan — ini sistem 3 jam yang nyelametin jadwal kuliah & upload.',
    theme: 'Produktivitas',
    goal: 'Edukatif & Saveable',
    style: 'Edukatif & Step-by-Step',
    saved: true,
    createdAt: 'Hari ini · 09:15',
  },
  {
    id: 'idea-2',
    title: 'Review Tools Digital untuk Riset & Scripting Cepat',
    description:
      'Bandingkan alur kerja sebelum dan sesudah pakai workspace terpadu, lengkap dengan template checklist mingguan yang bisa langsung dipakai.',
    audience: 'Social Media Manager & Freelancer',
    format: 'YouTube Video 8 menit + LinkedIn Carousel',
    platforms: ['youtube', 'linkedin'],
    hook: 'Kenapa tim kecil bisa terbit di 6 platform tiap minggu? Kuncinya bukan lembur, tapi alur ini.',
    theme: 'Tools & Workflow',
    goal: 'Authority & Traffic',
    style: 'Review & Perbandingan',
    saved: true,
    createdAt: 'Hari ini · 11:40',
  },
  {
    id: 'idea-3',
    title: 'Cara Membangun Personal Brand dari Nol di 2026',
    description:
      'Rangkum 5 langkah menemukan positioning unik, mengemas pengalaman harian jadi thread tajam di X, dan memicu diskusi sehat di Facebook Group.',
    audience: 'Young Professionals & Indie Builders',
    format: 'X Thread 6 Bagian + Facebook Post',
    platforms: ['x', 'facebook'],
    hook: 'Follower sedikit bukan alasan sepi peluang. Ini 5 pola konten yang bikin orang ingat namamu:',
    theme: 'Personal Branding',
    goal: 'Engagement & Komunitas',
    style: 'Storytelling & Personal',
    saved: false,
    createdAt: 'Kemarin · 16:20',
  },
];

export const INITIAL_SCHEDULED_POSTS: ScheduledPost[] = [
  {
    id: 'post-1',
    title: 'Tips Produktivitas Mahasiswa',
    headline: '3 Jam Batching = Konten 1 Minggu Aman',
    caption:
      'Banyak kreator kelelahan karena mikir ide dan posting di hari yang sama. Coba pisahkan hari riset, produksi, dan jadwal tayang pakai kalender terstruktur.',
    cta: 'Simpan checklist ini buat minggu depan!',
    hashtags: ['#ContentBatching', '#ReelsTips', '#PublixWorkflow'],
    platforms: ['instagram', 'tiktok'],
    format: 'Reels',
    date: '2026-12-09',
    time: '18:30',
    status: 'Scheduled',
    thumbnail: ASSETS.verticalReel,
    mediaType: 'video',
    assignee: 'Tim Konten',
    approvedBy: 'Reviewer Tim',
    approvedAt: '08 Des · 14:20',
    revisions: [],
  },
  {
    id: 'post-2',
    title: 'Review Tools Digital',
    headline: 'Workflow Multi-Platform Tanpa Pindah Tab',
    caption:
      'Dari brainstorming ide sampai cek preview X 280 karakter dan thumbnail YouTube 16:9, semua cukup di satu meja kerja kreatif. Lihat breakdown lengkapnya di video terbaru.',
    cta: 'Tonton video lengkap & tinggalkan komentar.',
    hashtags: ['#YouTubeID', '#WorkflowTools'],
    platforms: ['youtube', 'linkedin'],
    format: 'YouTube Video',
    date: '2026-12-10',
    time: '12:00',
    status: 'Approved',
    thumbnail: ASSETS.youtubeDesk,
    mediaType: 'video',
    assignee: 'Tim Video',
    approvedBy: 'Lead Editorial',
    approvedAt: '08 Des · 17:05',
    revisions: [],
  },
  {
    id: 'post-3',
    title: 'Cara Membangun Personal Brand',
    headline: 'Konsisten Tanpa Harus Terlihat Sempurna',
    caption:
      'Dokumentasikan proses belajarmu setiap minggu. Audiens lebih terhubung dengan cerita nyata dan pelajaran jujur daripada teori yang terlalu kaku.',
    cta: 'Balas dengan topik yang lagi kamu bangun bulan ini!',
    hashtags: ['#BuildInPublic', '#PersonalBrand'],
    platforms: ['x', 'facebook'],
    format: 'X Post',
    date: '2026-12-11',
    time: '09:00',
    status: 'Needs Revision',
    thumbnail: ASSETS.deskFlatlay,
    mediaType: 'carousel',
    carouselSlides: [ASSETS.deskFlatlay, ASSETS.productSquare, ASSETS.podcastMic],
    assignee: 'Tim Copywriter',
    revisions: [
      {
        id: 'rev-1',
        author: 'Editor Reviewer',
        text: 'Mohon ringkas kalimat pembuka agar lebih tajam di preview X, lalu tambahkan slide ringkasan checklist di slide ke-3.',
        createdAt: 'Hari ini · 10:15',
        resolved: false,
      },
    ],
  },
  {
    id: 'post-4',
    title: 'Daily Vlog Studio Setup',
    headline: 'Di Balik Layar Rekaman Episode 14',
    caption:
      'Intip setup pencahayaan natural dan mic meja sederhana yang kami pakai untuk merekam podcast dan Shorts sekaligus dalam satu sesi.',
    cta: 'Subscribe buat episode mingguan berikutnya.',
    hashtags: ['#YouTubeShorts', '#PodcastSetup'],
    platforms: ['youtube', 'instagram'],
    format: 'YouTube Shorts',
    date: '2026-12-14',
    time: '19:00',
    status: 'In Review',
    thumbnail: ASSETS.podcastMic,
    mediaType: 'video',
    assignee: 'Tim Produksi',
    revisions: [],
  },
  {
    id: 'post-5',
    title: 'Q&A Session Komunitas Kreator',
    headline: 'Jawab Pertanyaan Seputar Kalender Konten',
    caption:
      'Terima kasih untuk 140+ pertanyaan di grup minggu ini! Berikut rangkuman cara menentukan jam posting terbaik di Facebook dan LinkedIn.',
    cta: 'Bagikan ke rekan tim kamu yang lagi nyusun kalender Q1.',
    hashtags: ['#KomunitasKreator', '#ContentStrategy'],
    platforms: ['facebook', 'linkedin'],
    format: 'Facebook Post',
    date: '2026-12-07',
    time: '15:00',
    status: 'Published',
    thumbnail: ASSETS.productSquare,
    mediaType: 'carousel',
    carouselSlides: [ASSETS.productSquare, ASSETS.deskFlatlay, ASSETS.youtubeDesk],
    assignee: 'Tim Komunitas',
    approvedBy: 'Admin Workspace',
    approvedAt: '06 Des · 19:00',
    revisions: [],
  },
  {
    id: 'post-6',
    title: 'Micro-Notes: Aturan Hook 3 Detik',
    headline: 'Kalimat Pertama Menentukan 80% Retention',
    caption:
      'Jangan buka video atau thread dengan salam terlalu panjang. Langsung lempar masalah spesifik yang dirasakan audiens hari ini.',
    cta: 'Setuju atau punya teknik hook favorit lain?',
    hashtags: ['#CreatorNotes', '#Hook3Detik'],
    platforms: ['x', 'tiktok'],
    format: 'X Post',
    date: '2026-12-15',
    time: '10:30',
    status: 'Draft',
    thumbnail: ASSETS.deskFlatlay,
    mediaType: 'image',
    assignee: 'Tim Konten',
    revisions: [],
  },
];

export const INITIAL_CREATIVE_BOX: CreativeAsset[] = [
  {
    id: 'box-1',
    title: 'Sistem Batching Konten 3 Jam',
    category: 'Video & Reels',
    formatLabel: 'Instagram Reels · 00:45',
    platform: 'instagram',
    platformFormat: 'Reels',
    headline: '3 Jam Batching = 7 Konten Aman',
    caption:
      'Rahasia konsisten upload tanpa begadang: pisahkan sesi ideasi, rekaman, dan scheduling. Simpan template ini biar minggu depan jauh lebih tenang.',
    cta: 'Simpan & coba akhir pekan ini',
    hashtags: ['#ContentBatching', '#ReelsIndonesia', '#CreativeRoutine'],
    thumbnail: ASSETS.verticalReel,
    mediaType: 'video',
    aspectVariant: 'tall',
    duration: '0:45',
    viewsLabel: '18.4K tayangan',
    createdAt: '08 Des 2026',
  },
  {
    id: 'box-2',
    title: 'Setup Meja Produksi & Review Tools',
    category: 'YouTube & Shorts',
    formatLabel: 'YouTube Video · 12:18',
    platform: 'youtube',
    platformFormat: 'YouTube Video',
    headline: 'Bedah Workflow Tim Kreatif 2026',
    caption:
      'Tur lengkap meja kerja dan cara menyinkronkan ide dari Idea Pop langsung ke jadwal multi-platform untuk YouTube, LinkedIn, dan X.',
    cta: 'Tonton selengkapnya di YouTube',
    hashtags: ['#DeskSetup', '#CreatorWorkflow', '#YouTubeID'],
    thumbnail: ASSETS.youtubeDesk,
    mediaType: 'video',
    aspectVariant: 'wide',
    duration: '12:18',
    viewsLabel: '24.2K views',
    createdAt: '06 Des 2026',
  },
  {
    id: 'box-3',
    title: 'Carousel Moodboard Kampanye Desember',
    category: 'Poster & Foto',
    formatLabel: 'Facebook Post · Carousel 3 Slide',
    platform: 'facebook',
    platformFormat: 'Facebook Post',
    headline: 'Visual Direction Pastel Studio',
    caption:
      'Referensi warna hangat dan komposisi meja untuk kampanye akhir tahun. Geser slide untuk melihat variasi warna & layout.',
    cta: 'Tulis pendapatmu di kolom komentar',
    hashtags: ['#VisualDirection', '#CreativeCommunity', '#DesainKonten'],
    thumbnail: ASSETS.deskFlatlay,
    mediaType: 'carousel',
    carouselSlides: [ASSETS.deskFlatlay, ASSETS.productSquare, ASSETS.podcastMic],
    aspectVariant: 'square',
    viewsLabel: '4.1K jangkauan',
    createdAt: '05 Des 2026',
  },
  {
    id: 'box-4',
    title: 'Thread: 5 Pola Konten Personal Brand',
    category: 'Caption & Thread',
    formatLabel: 'X Post · 218 karakter',
    platform: 'x',
    platformFormat: 'X Post',
    headline: 'Konsisten > Perfeksionis',
    caption:
      'Personal brand kuat lahir dari dokumentasi proses nyata, bukan nunggu semua sempurna. Mulai dari 1 insight kerja tiap Selasa & Kamis.',
    cta: 'Repost kalau kamu setuju',
    hashtags: ['#BuildInPublic', '#PersonalBrand'],
    thumbnail: ASSETS.productSquare,
    mediaType: 'text',
    aspectVariant: 'square',
    viewsLabel: '9.8K impressions',
    createdAt: '04 Des 2026',
  },
  {
    id: 'box-5',
    title: 'Behind The Scenes Podcast Episode 14',
    category: 'YouTube & Shorts',
    formatLabel: 'YouTube Shorts · 00:58',
    platform: 'youtube',
    platformFormat: 'YouTube Shorts',
    headline: 'Trik Audio Jernih di Ruangan Biasa',
    caption:
      'Nggak butuh studio kedap suara mahal — cukup atur jarak mic 15cm dan gunakan panel kain sederhana di belakang kamera.',
    cta: 'Subscribe untuk tips produksi harian',
    hashtags: ['#YouTubeShorts', '#PodcastTips', '#AudioCreator'],
    thumbnail: ASSETS.podcastMic,
    mediaType: 'video',
    aspectVariant: 'tall',
    duration: '0:58',
    viewsLabel: '31.5K views',
    createdAt: '03 Des 2026',
  },
  {
    id: 'box-6',
    title: 'Framework Editorial B2B & Creative Lead',
    category: 'Poster & Foto',
    formatLabel: 'LinkedIn Post · Carousel 3 Slide',
    platform: 'linkedin',
    platformFormat: 'LinkedIn Post',
    headline: 'Mengukur Dampak Konten Tanpa Vanity Metrics',
    caption:
      'Alih-alih hanya mengejar jumlah likes, tim kami mulai memantau rasio konten tersimpan dan percakapan relevan yang muncul dari setiap studi kasus mingguan.\n\nGeser slide di bawah untuk melihat 3 metrik utama yang dievaluasi setiap Jumat.',
    cta: 'Simpan catatan ini untuk review tim mingguan',
    hashtags: ['#ContentStrategy', '#LinkedInCreator', '#EditorialOps'],
    thumbnail: ASSETS.productSquare,
    mediaType: 'carousel',
    carouselSlides: [ASSETS.productSquare, ASSETS.youtubeDesk, ASSETS.deskFlatlay],
    aspectVariant: 'wide',
    viewsLabel: '6.7K impressions',
    createdAt: '01 Des 2026',
  },
  {
    id: 'box-7',
    title: 'Transisi Cepat Editing di Meja Kerja',
    category: 'Video & Reels',
    formatLabel: 'TikTok Video · 00:32',
    platform: 'tiktok',
    platformFormat: 'TikTok Video',
    headline: 'POV: Bikin 3 Draft Konten Sebelum Makan Siang',
    caption:
      'Dari catatan kasar di Idea Pop langsung jadi draft siap tayang di Magic Studio. Enak banget pas alurnya udah rapi.',
    cta: 'Coba alur ini hari ini!',
    hashtags: ['#TikTokCreator', '#EditingTips', '#DayInTheLife'],
    thumbnail: ASSETS.verticalReel,
    mediaType: 'video',
    aspectVariant: 'tall',
    duration: '0:32',
    viewsLabel: '42.1K views',
    createdAt: '30 Nov 2026',
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    text: 'Konten Q&A Session Komunitas dipublikasikan ke Facebook & LinkedIn',
    timeAgo: '2 jam lalu',
    platform: 'facebook',
    type: 'publish',
  },
  {
    id: 'act-2',
    text: 'Catatan revisi ditambahkan pada "Cara Membangun Personal Brand"',
    timeAgo: '3 jam lalu',
    platform: 'x',
    type: 'revision',
  },
  {
    id: 'act-3',
    text: 'Review Tools Digital disetujui untuk tayang di YouTube',
    timeAgo: 'Kemarin',
    platform: 'youtube',
    type: 'approval',
  },
  {
    id: 'act-4',
    text: 'Ide baru "Tips Produktivitas Mahasiswa" disimpan di Idea Pop',
    timeAgo: '2 hari lalu',
    platform: 'instagram',
    type: 'idea',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Pengingat tayang: Tips Produktivitas Mahasiswa',
    detail: 'Klik untuk membuka preview seluler & jadwal Instagram/TikTok (18:30 WIB).',
    timeAgo: '15 menit lalu',
    read: false,
    targetSection: 'post-plan',
    targetPostId: 'post-1',
    platform: 'instagram',
  },
  {
    id: 'notif-2',
    title: 'Butuh Revisi: Cara Membangun Personal Brand',
    detail: 'Ada 1 catatan revisi baru di kotak revisi Post & Plan. Klik untuk meninjau.',
    timeAgo: '1 jam lalu',
    read: false,
    targetSection: 'post-plan',
    targetPostId: 'post-3',
    platform: 'x',
  },
  {
    id: 'notif-3',
    title: 'Video YouTube Siap: Setup Meja Produksi',
    detail: 'Klik untuk memutar video preview di My Creative Box.',
    timeAgo: 'Kemarin',
    read: true,
    targetSection: 'creative-box',
    targetAssetId: 'box-2',
    platform: 'youtube',
  },
];

export function buildTemplateIdeas(params: {
  theme: string;
  goal: string;
  audience: string;
  platforms: PlatformId[];
  style: string;
}): ContentIdea[] {
  const activePlatforms: PlatformId[] =
    params.platforms.length > 0 ? params.platforms : ['instagram', 'tiktok'];
  const theme = params.theme.trim() || 'Produktivitas & Creative Workflow';
  const audience = params.audience.trim() || 'Kreator digital & young professionals';
  const goal = params.goal.trim() || 'Engagement & Brand Awareness';
  const style = params.style || 'Edukatif & Step-by-Step';

  const templates: Array<{
    title: string;
    description: string;
    formatHint: (p: PlatformId[]) => string;
    hook: string;
  }> = [
    {
      title: `3 Kesalahan Umum Saat Mulai ${theme}`,
      description: `Bahas pola yang paling sering bikin progres melambat dengan pendekatan ${style.toLowerCase()}, lalu beri solusi praktis yang langsung bisa diterapkan untuk mencapai target ${goal.toLowerCase()}.`,
      formatHint: (pls) => {
        if (pls.includes('x')) return 'X Thread 5 Bagian + Ringkasan Visual';
        if (pls.includes('youtube')) return 'YouTube Video 7 Menit + Shorts Cut';
        return 'Instagram Reels / TikTok 45 Detik';
      },
      hook: `Banyak yang gagal konsisten soal ${theme} bukan karena malas, tapi 3 hal ini...`,
    },
    {
      title: `Blueprint Harian ${theme} untuk ${audience}`,
      description: `Sajikan langkah konkret dari pagi sampai sore yang mudah diikuti tanpa alat mahal. Cocok disimpan dan dibagikan ke tim atau rekan belajar.`,
      formatHint: (pls) => {
        if (pls.includes('linkedin')) return 'LinkedIn Carousel 6 Slide';
        if (pls.includes('facebook')) return 'Facebook Post Carousel + Checklist';
        return 'Instagram Carousel + Caption Panduan';
      },
      hook: `Ini template harian ${theme} yang bikin hasil kerja lebih rapi dalam 7 hari.`,
    },
    {
      title: `Studi Kasus: Dampak Nyata ${theme} dalam 14 Hari`,
      description: `Tampilkan perbandingan sebelum dan sesudah menerapkan strategi baru lengkap dengan data sederhana agar audiens makin percaya dan terinspirasi.`,
      formatHint: (pls) => {
        if (pls.includes('youtube')) return 'YouTube Shorts (0:50) + Deskripsi SEO';
        if (pls.includes('facebook')) return 'Facebook Post Studi Kasus + Tanya Jawab';
        return 'Multi-Platform Story & Short Video';
      },
      hook: `Kami coba ubah 1 kebiasaan kecil di ${theme} selama 2 minggu — ini hasilnya.`,
    },
    {
      title: `Q&A Cepat: Mitos vs Fakta Seputar ${theme}`,
      description: `Kemas pertanyaan paling sering muncul dari ${audience} menjadi format tanya-jawab cepat yang memicu komentar dan diskusi di kolom balasan.`,
      formatHint: (pls) => {
        if (pls.includes('x')) return 'X Post Interaktif (<= 240 karakter)';
        if (pls.includes('tiktok')) return 'TikTok Q&A Green Screen';
        return 'Facebook & LinkedIn Discussion Post';
      },
      hook: `Masih percaya mitos soal ${theme}? Yuk cek faktanya bareng-bareng.`,
    },
  ];

  return templates.map((tpl, idx) => {
    const chosen =
      activePlatforms.length === 1
        ? activePlatforms
        : [
            activePlatforms[idx % activePlatforms.length],
            activePlatforms[(idx + 1) % activePlatforms.length],
          ].filter((v, i, a) => a.indexOf(v) === i);

    return {
      id: `idea-gen-${Date.now()}-${idx}`,
      title: tpl.title,
      description: tpl.description,
      audience,
      format: tpl.formatHint(chosen),
      platforms: chosen,
      hook: tpl.hook,
      theme,
      goal,
      style,
      saved: false,
      createdAt: 'Baru saja',
    };
  });
}

export function buildTemplateCaption(params: {
  idea: string;
  platform: PlatformId;
  format: string;
  tone: string;
}): {
  headline: string;
  caption: string;
  cta: string;
  hashtags: string[];
} {
  const topic = params.idea.trim() || 'Strategi membuat konten konsisten tiap minggu';
  if (params.platform === 'x') {
    return {
      headline: topic.slice(0, 48),
      caption: `${topic.slice(0, 145)} — kuncinya bukan kerja lebih lama, tapi punya sistem ide sampai jadwal di satu tempat.`,
      cta: 'Reply kalau kamu setuju!',
      hashtags: ['#CreatorNotes', '#PublixWorkflow'],
    };
  }
  if (params.platform === 'linkedin') {
    return {
      headline: `Insight Praktis: ${topic.slice(0, 56)}`,
      caption: `Dalam beberapa bulan terakhir, tim kami belajar bahwa ${topic.toLowerCase()} jauh lebih efektif ketika seluruh prosesnya terdokumentasi rapi.\n\nAlih-alih memikirkan konten secara mendadak, sisihkan satu blok waktu khusus untuk menyusun ide, memvalidasi preview tiap kanal, lalu menjadwalkan tayang secara bertahap.\n\nHasilnya: kualitas pesan lebih terjaga dan kolaborasi tim jauh lebih ringan.`,
      cta: 'Bagaimana alur kerja konten tim Anda minggu ini? Bagikan di komentar.',
      hashtags: ['#ContentStrategy', '#CreativeOperations', '#PersonalBranding'],
    };
  }
  if (params.platform === 'youtube') {
    return {
      headline: `${topic.slice(0, 58)} (Panduan Lengkap)`,
      caption: `Di video ini kita bahas tuntas ${topic.toLowerCase()} langkah demi langkah dengan gaya ${params.tone.toLowerCase()}. Mulai dari penyusunan hook, penyesuaian format visual, hingga jadwal rilis mingguan yang realistis.`,
      cta: 'Like, subscribe, dan tulis topik lanjutan yang ingin kamu bahas!',
      hashtags: ['#YouTubeID', '#ContentPlanner', '#CreatorTips'],
    };
  }
  if (params.platform === 'facebook') {
    return {
      headline: `Yuk Diskusi: ${topic.slice(0, 50)}`,
      caption: `Halo teman-teman komunitas! Hari ini kita bahas ${topic.toLowerCase()} dengan pendekatan ${params.tone.toLowerCase()}. Menurut pengalaman kalian, bagian mana yang paling menantang saat mengeksekusinya?`,
      cta: 'Tulis pengalamanmu di kolom komentar & share ke rekan satu tim!',
      hashtags: ['#KomunitasKreator', '#BelajarBareng', '#TipsKonten'],
    };
  }
  return {
    headline: `${topic.slice(0, 52)}`,
    caption: `Berhenti menebak-nebak setiap mau posting. Mulai terapkan ${topic.toLowerCase()} dengan alur yang lebih terukur, ringan, dan menyenangkan untuk dijalani setiap minggu.`,
    cta: 'Simpan postingan ini biar gampang dicoba nanti!',
    hashtags: ['#CreativeSpace', '#ContentCreatorID', '#PublixStudio'],
  };
}
