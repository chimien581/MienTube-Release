const PIPED_INSTANCES = [
  'https://api.piped.private.coffee',
  'https://pipedapi.ducks.party'
];

let currentInstance = PIPED_INSTANCES[0];
let currentVideoId = null;
let currentVideoData = null;
let isFeedLoading = false;
let feedPage = 1;
let currentCategory = 'All';
let ytPlayer = null;

const DEFAULT_MUSIC_VIDEOS = [
  {
    id: 'abPmZCZZrFA',
    title: 'SƠN TÙNG M-TP | ĐỪNG LÀM TRÁI TIM ANH ĐAU | OFFICIAL MUSIC VIDEO',
    uploaderName: 'Sơn Tùng M-TP Official',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/abPmZCZZrFA/hqdefault.jpg',
    duration: '5:24',
    views: '95M views',
    uploaded: '3 tháng trước',
    likes: 2400000,
    subs: '10.5M subscribers'
  },
  {
    id: 'zoEtcR5EW08',
    title: 'SƠN TÙNG M-TP | CHÚNG TA CỦA TƯƠNG LAI | OFFICIAL MUSIC VIDEO',
    uploaderName: 'Sơn Tùng M-TP Official',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/zoEtcR5EW08/hqdefault.jpg',
    duration: '4:37',
    views: '92M views',
    uploaded: '6 tháng trước',
    likes: 1950000,
    subs: '10.5M subscribers'
  },
  {
    id: 'i0nd3NPJ4MI',
    title: 'HIEUTHUHAI - KHÔNG THỂ SAY (prod. by Kewtiie) l Official Video',
    uploaderName: 'HIEUTHUHAI',
    uploaderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/i0nd3NPJ4MI/hqdefault.jpg',
    duration: '3:48',
    views: '45M views',
    uploaded: '1 năm trước',
    likes: 890000,
    subs: '1.9M subscribers'
  },
  {
    id: 'GpmOn4RyzZI',
    title: 'TĂNG DUY TÂN - CẮT ĐÔI NỖI SẦU (ft DRUM7) | OFFICIAL MUSIC VIDEO',
    uploaderName: 'Tăng Duy Tân',
    uploaderAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/GpmOn4RyzZI/hqdefault.jpg',
    duration: '3:15',
    views: '115M views',
    uploaded: '1 năm trước',
    likes: 1250000,
    subs: '2.3M subscribers'
  },
  {
    id: 'F5tSoaJ93ac',
    title: 'VŨ. - LẠ LÙNG (ORIGINAL)',
    uploaderName: 'Vũ. Official',
    uploaderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/F5tSoaJ93ac/hqdefault.jpg',
    duration: '4:21',
    views: '148M views',
    uploaded: '6 năm trước',
    likes: 1250000,
    subs: '1.5M subscribers'
  },
  {
    id: 'ukHK1GVyr0I',
    title: 'ĐEN - NẤU ĂN CHO EM ft. PIALINH (M/V)',
    uploaderName: 'Đen Vâu Official',
    uploaderAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/ukHK1GVyr0I/hqdefault.jpg',
    duration: '4:46',
    views: '72M views',
    uploaded: '1 năm trước',
    likes: 1550000,
    subs: '5.4M subscribers'
  },
  {
    id: '0yHtYPeK2Jg',
    title: 'THỊ MẦU - HÒA MINZY x MASEW | OFFICIAL MUSIC VIDEO',
    uploaderName: 'Hòa Minzy',
    uploaderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/0yHtYPeK2Jg/hqdefault.jpg',
    duration: '4:02',
    views: '82M views',
    uploaded: '1 năm trước',
    likes: 980000,
    subs: '2.9M subscribers'
  },
  {
    id: '3tmd-ClpJxA',
    title: 'HOÀNG THÙY LINH - BO XÌ BO (Official Music Video)',
    uploaderName: 'Hoàng Thùy Linh',
    uploaderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/3tmd-ClpJxA/hqdefault.jpg',
    duration: '3:30',
    views: '65M views',
    uploaded: '1 năm trước',
    likes: 760000,
    subs: '1.9M subscribers'
  }
];

const DEFAULT_KARAOKE_VIDEOS = [
  {
    id: 'C6_23xMdPYo',
    title: 'KARAOKE KHÔNG MÔN ĐĂNG HỘ ĐỐI - NGUYỄN VĨ | TONE NAM CHUẨN',
    uploaderName: 'Hoàng Dũng Karaoke',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/C6_23xMdPYo/hqdefault.jpg',
    duration: '4:52',
    views: '16M views',
    uploaded: '4 tháng trước',
    likes: 220000,
    subs: '1.2M subscribers'
  },
  {
    id: 'Vv2mtx5ZWwE',
    title: 'NGÀY MAI NGƯỜI TA LẤY CHỒNG - THÀNH ĐẠT | KARAOKE TONE NAM BEAT CHUẨN',
    uploaderName: 'THÀNH ĐẠT MUSIC',
    uploaderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/Vv2mtx5ZWwE/hqdefault.jpg',
    duration: '5:12',
    views: '28M views',
    uploaded: '1 năm trước',
    likes: 380000,
    subs: '2.1M subscribers'
  },
  {
    id: 'KDA_f9PsPAY',
    title: 'SẦU TÍM THIỆP HỒNG - KARAOKE SONG CA NHẠC SỐNG DỄ HÁT NHẤT',
    uploaderName: 'Karaoke Nhật Nguyễn',
    uploaderAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/KDA_f9PsPAY/hqdefault.jpg',
    duration: '5:40',
    views: '42M views',
    uploaded: '2 năm trước',
    likes: 490000,
    subs: '3.6M subscribers'
  },
  {
    id: 'QD80ebxomss',
    title: '「KARAOKE/BEAT」HOA NỞ KHÔNG MÀU - HOÀI LÂM | TONE NAM CHUẨN',
    uploaderName: 'Nguyễn Minh Cường Official',
    uploaderAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/QD80ebxomss/hqdefault.jpg',
    duration: '5:20',
    views: '52M views',
    uploaded: '3 năm trước',
    likes: 610000,
    subs: '3.1M subscribers'
  },
  {
    id: 'Eq0dxOeUtjY',
    title: 'KARAOKE - KẺ SAY TÌNH - QUỐC THIÊN | SÁNG TÁC LÊ CƯƠNG',
    uploaderName: 'Quốc Thiên Official',
    uploaderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/Eq0dxOeUtjY/hqdefault.jpg',
    duration: '5:10',
    views: '12M views',
    uploaded: '6 tháng trước',
    likes: 195000,
    subs: '1.4M subscribers'
  },
  {
    id: 'IUXgq9HvDDc',
    title: 'KARAOKE CÁNH HOA TÀN - HƯƠNG TRÀM | TONE NỮ PHÒNG THU STUDIO',
    uploaderName: 'Phúc Vinh Karaoke',
    uploaderAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/IUXgq9HvDDc/hqdefault.jpg',
    duration: '4:45',
    views: '15M views',
    uploaded: '1 năm trước',
    likes: 210000,
    subs: '920K subscribers'
  },
  {
    id: 'x40umd9-UYE',
    title: 'NHẠC TREND TIKTOK REMIX 2026 | NONSTOP VIỆT MIX 2026 BASS CỰC MẠNH',
    uploaderName: 'Việt Mix TV',
    uploaderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/x40umd9-UYE/hqdefault.jpg',
    duration: '42:15',
    views: '25M views',
    uploaded: '2 tháng trước',
    likes: 420000,
    subs: '2.5M subscribers'
  },
  {
    id: 'FuVTGA0FOvk',
    title: 'TOP 20 CA KHÚC BOLERO HẢI NGOẠI HAY NHẤT - LIÊN KHÚC QUA CƠN MÊ',
    uploaderName: 'Asia Entertainment Official',
    uploaderAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/FuVTGA0FOvk/hqdefault.jpg',
    duration: '1:15:30',
    views: '35M views',
    uploaded: '1 năm trước',
    likes: 540000,
    subs: '4.8M subscribers'
  }
];

const DEFAULT_MOVIE_VIDEOS = [
  {
    id: 'G3uU6Wf8xX0',
    title: 'MAI - OFFICIAL TRAILER | KHỞI CHIẾU MÙNG 1 TẾT 2024 | TRẤN THÀNH',
    uploaderName: 'TRẤN THÀNH TOWN',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/G3uU6Wf8xX0/hqdefault.jpg',
    duration: '2:28',
    views: '22M views',
    uploaded: '1 năm trước',
    likes: 380000,
    subs: '6.2M subscribers'
  },
  {
    id: 'zCQu3mR9Jq0',
    title: 'LẬT MẶT 7: MỘT ĐIỀU ƯỚC | TEASER TRAILER | KC: 26.04.2024 | LÝ HẢI PRODUCTION',
    uploaderName: 'Lý Hải Production',
    uploaderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/zCQu3mR9Jq0/hqdefault.jpg',
    duration: '2:15',
    views: '18M views',
    uploaded: '10 tháng trước',
    likes: 290000,
    subs: '4.5M subscribers'
  },
  {
    id: 'tN8o_E_GdMw',
    title: 'HAI PHƯỢNG - OFFICIAL TRAILER | NGÔ THANH VÂN, PHAN THANH NHIÊN',
    uploaderName: 'Studio68',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/tN8o_E_GdMw/hqdefault.jpg',
    duration: '2:35',
    views: '30M views',
    uploaded: '3 năm trước',
    likes: 420000,
    subs: '1.2M subscribers'
  },
  {
    id: '8dJy1p_49uE',
    title: 'PHIM KIẾM HIỆP KIM DUNG: THIÊN LONG BÁT BỘ - TẬP 1 THUYẾT MINH FULL HD',
    uploaderName: 'Phim Kiếm Hiệp Chọn Lọc',
    uploaderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/8dJy1p_49uE/hqdefault.jpg',
    duration: '45:12',
    views: '14M views',
    uploaded: '2 năm trước',
    likes: 190000,
    subs: '890K subscribers'
  },
  {
    id: 'kXYiU_JCYtU',
    title: 'NHÀ BÀ NỮ - TRAILER CHÍNH THỨC | KHỞI CHIẾU MÙNG 1 TẾT',
    uploaderName: 'TRẤN THÀNH TOWN',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/kXYiU_JCYtU/hqdefault.jpg',
    duration: '2:40',
    views: '28M views',
    uploaded: '2 năm trước',
    likes: 310000,
    subs: '6.2M subscribers'
  },
  {
    id: 'kJQP7kiw5Fk',
    title: 'TÂY DU KÝ 1986 BẢN GỐC CHUẨN 4K - TẬP 1: HẦU VƯƠNG XUẤT THẾ (LỒNG TIẾNG)',
    uploaderName: 'Kênh Phim Kinh Điển',
    uploaderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/kJQP7kiw5Fk/hqdefault.jpg',
    duration: '52:18',
    views: '45M views',
    uploaded: '3 năm trước',
    likes: 670000,
    subs: '2.1M subscribers'
  },
  {
    id: 'fJ9rUzIMcZQ',
    title: 'DORAEMON THE MOVIE: NOBITA VÀ BẢN GIAO HƯỞNG ĐỊA CẦU - OFFICIAL TRAILER',
    uploaderName: 'POPS Anime',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/fJ9rUzIMcZQ/hqdefault.jpg',
    duration: '1:45',
    views: '12M views',
    uploaded: '6 tháng trước',
    likes: 210000,
    subs: '3.9M subscribers'
  },
  {
    id: '7b7UqF6uKXs',
    title: 'MẮT BIẾC - OFFICIAL SOUNDTRACK & TRAILER | VICTOR VŨ',
    uploaderName: 'Galaxy Studio',
    uploaderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop',
    thumbnail: 'https://i.ytimg.com/vi/7b7UqF6uKXs/hqdefault.jpg',
    duration: '2:50',
    views: '35M views',
    uploaded: '4 năm trước',
    likes: 580000,
    subs: '1.8M subscribers'
  }
];

const DEFAULT_VIDEOS = [
  ...DEFAULT_MUSIC_VIDEOS,
  ...DEFAULT_MOVIE_VIDEOS,
  ...DEFAULT_KARAOKE_VIDEOS
];

const FALLBACK_COMMENTS = [
  {
    author: '@AlexMusicVibes',
    thumbnail: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=64&h=64&fit=crop',
    commentedTime: '2 days ago',
    commentText: 'This video never gets old! Pure masterpiece every single time.',
    likeCount: 4320
  },
  {
    author: '@StreamLover',
    thumbnail: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=64&h=64&fit=crop',
    commentedTime: '4 days ago',
    commentText: 'Clean playback with zero ads, loving this interface!',
    likeCount: 1845
  },
  {
    author: '@SoundMaster_Pro',
    thumbnail: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop',
    commentedTime: '1 week ago',
    commentText: 'The sound mixing and production here is completely next level.',
    likeCount: 940
  },
  {
    author: '@CinemaBuff',
    thumbnail: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=64&h=64&fit=crop',
    commentedTime: '2 weeks ago',
    commentText: 'Who else is watching this today? Legendary timeless classic.',
    likeCount: 654
  }
];

function initSystemTheme() {
  const sync = () => {
    const isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.body.classList.remove('dark-theme', 'light-theme');
    document.body.classList.add(isDark ? 'dark-theme' : 'light-theme');
  };
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync);
  }
  sync();
}

const ALGO = {
  STOP_WORDS: new Set([
    'the', 'a', 'an', 'and', 'or', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 
    'by', 'from', 'official', 'video', 'music', 'hd', '4k', 'remastered', 'ft', 
    'feat', 'mv', 'lyrics', 'full', 'live', 'episode', 'ep', 'season', 'part', 'new'
  ]),

  getHistory() {
    try {
      return JSON.parse(localStorage.getItem('ytxtube_history') || '[]');
    } catch {
      return [];
    }
  },

  getPreferences() {
    try {
      return JSON.parse(localStorage.getItem('ytxtube_prefs') || '{"keywords":{}, "channels":{}}');
    } catch {
      return { keywords: {}, channels: {} };
    }
  },

  recordWatch(video) {
    if (!video || !video.id) return;
    try {
      let history = this.getHistory();
      history = history.filter(item => item.id !== video.id);
      history.unshift({
        id: video.id,
        title: video.title,
        uploader: video.uploaderName,
        timestamp: Date.now()
      });
      if (history.length > 50) history = history.slice(0, 50);
      localStorage.setItem('ytxtube_history', JSON.stringify(history));

      const prefs = this.getPreferences();
      if (video.uploaderName) {
        prefs.channels[video.uploaderName] = (prefs.channels[video.uploaderName] || 0) + 3;
      }
      if (video.title) {
        const words = video.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/);
        words.forEach(w => {
          if (w.length > 2 && !this.STOP_WORDS.has(w)) {
            prefs.keywords[w] = (prefs.keywords[w] || 0) + 1;
          }
        });
      }
      localStorage.setItem('ytxtube_prefs', JSON.stringify(prefs));
    } catch (e) {
      console.warn('Algorithm record note:', e);
    }
  },

  getTopInterests() {
    const prefs = this.getPreferences();
    const sortedKeywords = Object.entries(prefs.keywords || {})
      .sort((a, b) => b[1] - a[1])
      .map(entry => entry[0]);
    const sortedChannels = Object.entries(prefs.channels || {})
      .sort((a, b) => b[1] - a[1])
      .map(entry => entry[0]);

    const interests = [];
    if (sortedChannels.length > 0) interests.push(sortedChannels[0]);
    if (sortedKeywords.length > 0) interests.push(sortedKeywords[0]);
    if (sortedChannels.length > 1) interests.push(sortedChannels[1]);
    if (sortedKeywords.length > 1) interests.push(sortedKeywords[1]);

    return interests;
  }
};

function formatViews(views) {
  if (views === undefined || views === null) return '1.2M views';
  if (typeof views === 'string' && views.includes('view')) return views;
  const n = parseInt(views, 10);
  if (isNaN(n)) return '1.2M views';
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B views';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M views';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K views';
  return n + ' views';
}

function formatCount(count, fallback = '158K') {
  if (count === undefined || count === null) return fallback;
  const n = parseInt(count, 10);
  if (isNaN(n)) return fallback;
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return n.toString();
}

function formatDuration(sec) {
  if (sec === -1 || sec === null || sec === undefined) return 'LIVE';
  const s = parseInt(sec, 10);
  if (isNaN(s) || s < 0) return '0:00';
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const remSec = s % 60;
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${remSec.toString().padStart(2, '0')}`;
  }
  return `${mins}:${remSec.toString().padStart(2, '0')}`;
}

function formatUploadTime(dateStr, isLive = false) {
  if (isLive) return 'Streaming now';
  if (!dateStr) return 'Recently';
  return dateStr;
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand('copy');
  } catch (err) {}
  document.body.removeChild(textarea);
  return Promise.resolve();
}

async function fetchVideos(query = '', category = 'All') {
  let endpoint = `${currentInstance}/trending?region=US`;
  if (query) {
    endpoint = `${currentInstance}/search?q=${encodeURIComponent(query)}&filter=videos`;
  } else if (category && category !== 'All') {
    endpoint = `${currentInstance}/search?q=${encodeURIComponent(category)}&filter=videos`;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    const rawItems = Array.isArray(data) ? data : (data.items || []);

    if (rawItems.length > 0) {
      let parsed = rawItems
        .filter(item => {
          if (!query && category === 'All') {
            const isLive = item.duration === -1 || item.duration < 0 || (item.title && item.title.toLowerCase().includes('live'));
            const isNews = item.title && /news|aaj tak|india today|cnn|fox|bbc|abp/i.test(item.title);
            if (isLive && isNews) return false;
          }
          return true;
        })
        .map(item => parseVideoItem(item));

      return parsed.length > 0 ? parsed : DEFAULT_VIDEOS;
    }
  } catch (e) {
    console.warn('API fetch fallback:', e.message);
    for (const inst of PIPED_INSTANCES) {
      if (inst !== currentInstance) {
        currentInstance = inst;
        break;
      }
    }
  }

  if (query) {
    const qLower = query.toLowerCase();
    if (qLower.includes('karaoke')) {
      const filtered = DEFAULT_KARAOKE_VIDEOS.filter(v => 
        v.title.toLowerCase().includes(qLower) || 
        v.uploaderName.toLowerCase().includes(qLower)
      );
      return filtered.length > 0 ? filtered : DEFAULT_KARAOKE_VIDEOS;
    }
    if (qLower.includes('phim') || qLower.includes('movie') || qLower.includes('hoạt hình') || qLower.includes('chiếu rạp') || qLower.includes('kiếm hiệp') || qLower.includes('hành động')) {
      const filtered = DEFAULT_MOVIE_VIDEOS.filter(v => 
        v.title.toLowerCase().includes(qLower) || 
        v.uploaderName.toLowerCase().includes(qLower)
      );
      return filtered.length > 0 ? filtered : DEFAULT_MOVIE_VIDEOS;
    }
    const allFallback = [...DEFAULT_MUSIC_VIDEOS, ...DEFAULT_MOVIE_VIDEOS, ...DEFAULT_KARAOKE_VIDEOS];
    const filtered = allFallback.filter(v => 
      v.title.toLowerCase().includes(qLower) || 
      v.uploaderName.toLowerCase().includes(qLower)
    );
    return filtered.length > 0 ? filtered : (qLower.includes('nhạc') ? DEFAULT_MUSIC_VIDEOS : DEFAULT_VIDEOS);
  }
  return DEFAULT_VIDEOS;
}

function parseVideoItem(item) {
  let vid = item.url ? item.url.replace('/watch?v=', '') : item.id;
  if (vid && vid.includes('&')) vid = vid.split('&')[0];
  
  const isLive = item.duration === -1 || item.duration < 0 || (item.title && item.title.toLowerCase().includes('live'));

  return {
    id: vid || 'dQw4w9WgXcQ',
    title: item.title || 'YouTube Video',
    uploaderName: item.uploaderName || item.channel || 'Official Channel',
    uploaderAvatar: item.uploaderAvatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(item.uploaderName || 'YT')}`,
    thumbnail: item.thumbnail || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
    duration: isLive ? 'LIVE' : formatDuration(item.duration),
    isLive: isLive,
    views: formatViews(item.views),
    uploaded: formatUploadTime(item.uploadedDate || item.uploaded, isLive)
  };
}

async function getRecommendedFeed() {
  const interests = ALGO.getTopInterests();
  if (interests.length === 0) {
    return await fetchVideos();
  }

  try {
    const primaryQuery = interests[0];
    const secondaryQuery = interests.length > 1 ? interests[1] : null;

    const [primaryVideos, secondaryVideos, trendingVideos] = await Promise.all([
      fetchVideos(primaryQuery),
      secondaryQuery ? fetchVideos(secondaryQuery) : Promise.resolve([]),
      fetchVideos()
    ]);

    const combined = [];
    const seenIds = new Set();

    const addUnique = (list, count) => {
      let added = 0;
      for (const v of list) {
        if (!seenIds.has(v.id)) {
          seenIds.add(v.id);
          combined.push(v);
          added++;
          if (added >= count) break;
        }
      }
    };

    addUnique(primaryVideos, 4);
    if (secondaryVideos.length > 0) addUnique(secondaryVideos, 3);
    addUnique(trendingVideos, 6);
    addUnique(primaryVideos, 12);
    addUnique(trendingVideos, 12);

    return combined.length > 0 ? combined : DEFAULT_VIDEOS;
  } catch (e) {
    return await fetchVideos();
  }
}

// Toast Notification System
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `smarttube-toast toast-${type}`;
  let icon = 'ℹ️';
  if (type === 'priority') icon = '⭐';
  else if (type === 'queue') icon = '⏳';
  else if (type === 'tv') icon = '📺';
  else if (type === 'fav') icon = '❤️';
  else if (type === 'play') icon = '▶';

  toast.innerHTML = `<span style="font-size: 16px;">${icon}</span><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastOut 0.25s forwards';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 250);
  }, 2500);
}
window.showToast = showToast;

function renderGrid(videos, append = false) {
  const grid = document.getElementById('video-grid');
  const loader = document.getElementById('feed-loader');
  if (loader) loader.style.display = 'none';
  if (!grid) return;
  if (!append) grid.innerHTML = '';

  const list = (videos && videos.length > 0) ? videos : DEFAULT_VIDEOS;
  list.forEach(v => {
    const card = document.createElement('div');
    card.className = 'video-card';

    const badgeHtml = v.isLive || v.duration === 'LIVE'
      ? `<span class="live-badge">● LIVE</span>`
      : `<span class="duration-badge">${v.duration}</span>`;

    card.innerHTML = `
      <div class="thumbnail-box" style="cursor: pointer;">
        <img src="${v.thumbnail}" alt="${escapeHtml(v.title)}" loading="lazy" onerror="if(!this.dataset.step){this.dataset.step=1;this.src='https://i.ytimg.com/vi/${v.id}/mqdefault.jpg';}else if(this.dataset.step==1){this.dataset.step=2;this.src='https://i.ytimg.com/vi/${v.id}/default.jpg';}else{this.src='icon.png';}">
        ${badgeHtml}
      </div>
      <div class="card-details">
        <img class="card-avatar" src="${v.uploaderAvatar}" alt="${escapeHtml(v.uploaderName)}" onerror="this.src='https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(v.uploaderName)}'">
        <div class="card-meta">
          <h3 class="card-title" title="${escapeHtml(v.title)}" style="cursor: pointer;">${escapeHtml(v.title)}</h3>
          <div class="card-channel">${escapeHtml(v.uploaderName)}</div>
          <div class="card-views">${v.views} • ${v.uploaded}</div>
          <div class="card-quick-actions">
            <button class="btn-card-act act-play" title="Phát ngay trên máy">▶ Hát Ngay</button>
            <button class="btn-card-act act-priority" title="Ưu tiên phát tiếp theo">⭐ Ưu Tiên</button>
            <button class="btn-card-act act-queue" title="Thêm vào bài hát chờ">⏳ Chờ</button>
            <button class="btn-card-act act-more" title="Tùy chọn khác">⋮</button>
          </div>
        </div>
      </div>
    `;

    card.querySelector('.thumbnail-box').onclick = () => openWatchView(v);
    card.querySelector('.card-title').onclick = () => openWatchView(v);

    card.querySelector('.act-play').onclick = (e) => {
      e.stopPropagation();
      openWatchView(v);
    };
    card.querySelector('.act-priority').onclick = (e) => {
      e.stopPropagation();
      addToQueue(v, true);
    };
    card.querySelector('.act-queue').onclick = (e) => {
      e.stopPropagation();
      addToQueue(v, false);
    };
    card.querySelector('.act-more').onclick = (e) => {
      e.stopPropagation();
      openSongActionModal(v);
    };

    grid.appendChild(card);
  });
}

function loadNativePlayer(videoId, title) {
  const container = document.getElementById('player-container');
  if (!container) return;

  // Clean up previous instance cleanly
  if (ytPlayer && ytPlayer.destroy) {
    try { ytPlayer.destroy(); } catch (e) {}
    ytPlayer = null;
  }

  // Resolve valid HTTP origin for YouTube embed security handshake (prevents Error 153 black screen)
  let originParam = '';
  try {
    if (window.location.origin && window.location.origin !== 'null' && window.location.origin.startsWith('http')) {
      originParam = `&origin=${encodeURIComponent(window.location.origin)}`;
    } else {
      originParam = `&origin=${encodeURIComponent('http://localhost')}`;
    }
  } catch (e) {
    originParam = `&origin=${encodeURIComponent('http://localhost')}`;
  }

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&playsinline=1&rel=0&modestbranding=1${originParam}`;

  container.innerHTML = `
    <iframe 
      id="yt-embed" 
      src="${embedUrl}" 
      title="${escapeHtml(title)}" 
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      allowfullscreen 
      referrerpolicy="strict-origin-when-cross-origin"
      style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; display: block;">
    </iframe>
  `;

  // Attach postMessage listener for YouTube player events & auto-retry on restricted embeds
  if (!window._ytMessageListenerAttached) {
    window._ytMessageListenerAttached = true;
    window.addEventListener('message', (e) => {
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (data && (data.event === 'onError' || data.info === 150 || data.info === 101 || data.info === 153)) {
          console.warn('YouTube embed error fallback triggered:', data.info);
          const iframe = document.getElementById('yt-embed');
          if (iframe && !iframe.dataset.retried) {
            iframe.dataset.retried = 'true';
            iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&controls=1&rel=0`;
          }
        }
        // Auto play next queued song on end
        if (data && (data.event === 'onStateChange' && data.info === 0)) {
          console.log('[Player] Video kết thúc, chuyển bài kế tiếp...');
          playNextSong();
        }
      } catch (err) {}
    });
  }

  // Hook YT.Player if API is available
  if (typeof YT !== 'undefined' && YT.Player) {
    try {
      ytPlayer = new YT.Player('yt-embed', {
        host: 'https://www.youtube.com',
        events: {
          onReady: (event) => {
            try { event.target.playVideo(); } catch (e) {}
          },
          onStateChange: (event) => {
            if (event.data === 0) { // 0 = YT.PlayerState.ENDED
              console.log('[YT.Player] Video đã kết thúc, tự động phát bài kế tiếp trong hàng đợi...');
              playNextSong();
            }
          },
          onError: (event) => {
            console.warn('YT.Player error code:', event.data);
            const iframe = document.getElementById('yt-embed');
            if (iframe && !iframe.dataset.retried) {
              iframe.dataset.retried = 'true';
              iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1&controls=1`;
            }
          }
        }
      });
    } catch (e) {
      console.warn('YT.Player init note:', e);
    }
  }
}

async function fetchComments(videoId) {
  const mobileList = document.getElementById('comments-list');
  const desktopList = document.getElementById('desktop-comments-list');
  const previewCountEl = document.getElementById('comments-preview-count');
  const desktopCountEl = document.getElementById('desktop-comments-count');
  const drawerCountEl = document.getElementById('comments-drawer-count');
  const previewTextEl = document.getElementById('comments-preview-text');
  
  if (mobileList) mobileList.innerHTML = '<div style="padding: 24px; color: var(--yt-text-muted); text-align: center;">Loading comments...</div>';
  if (desktopList) desktopList.innerHTML = '<div style="padding: 24px; color: var(--yt-text-muted); text-align: center;">Loading comments...</div>';

  try {
    const res = await fetch(`${currentInstance}/comments/${videoId}`);
    if (!res.ok) throw new Error('Comments failed');
    const data = await res.json();
    
    const count = data.commentCount;
    const countStr = count ? `${count.toLocaleString()}` : 'Comments';
    if (previewCountEl) previewCountEl.textContent = countStr;
    if (desktopCountEl) desktopCountEl.textContent = countStr;
    if (drawerCountEl) drawerCountEl.textContent = countStr;

    const comments = data.comments;
    if (comments && comments.length > 0) {
      if (previewTextEl) previewTextEl.textContent = comments[0].commentText ? `"${comments[0].commentText}"` : 'Tap to view comments';
      renderComments(comments);
      return;
    }
  } catch (e) {
    console.warn('Comments fetch note:', e);
  }

  if (previewCountEl) previewCountEl.textContent = '1,842';
  if (desktopCountEl) desktopCountEl.textContent = '1,842';
  if (drawerCountEl) drawerCountEl.textContent = '1,842';
  if (previewTextEl) previewTextEl.textContent = `"${FALLBACK_COMMENTS[0].commentText}"`;
  renderComments(FALLBACK_COMMENTS);
}

function renderComments(comments) {
  const containers = [
    document.getElementById('comments-list'),
    document.getElementById('desktop-comments-list')
  ].filter(Boolean);

  containers.forEach(container => {
    container.innerHTML = '';
    comments.forEach(c => {
      const item = document.createElement('div');
      item.className = 'comment-item';

      const author = c.author || '@user';
      const avatar = c.thumbnail || `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(author)}`;
      const time = c.commentedTime || 'Recently';
      const text = c.commentText || '';
      const likes = c.likeCount || 0;

      item.innerHTML = `
        <img class="comment-avatar" src="${avatar}" alt="${escapeHtml(author)}" onerror="this.src='https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(author)}'">
        <div class="comment-body">
          <div class="comment-header">
            <span class="comment-author">${escapeHtml(author)}</span>
            <span class="comment-time">${escapeHtml(time)}</span>
          </div>
          <div class="comment-text">${escapeHtml(text)}</div>
          <div class="comment-actions">
            <button class="comment-like-btn" title="Like">
              <svg viewBox="0 0 24 24" class="yt-icon" style="width: 16px; height: 16px;"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" fill="currentColor"/></svg>
              <span class="comment-like-num">${likes > 0 ? formatCount(likes) : ''}</span>
            </button>
            <button class="comment-dislike-btn" title="Dislike">
              <svg viewBox="0 0 24 24" class="yt-icon" style="width: 16px; height: 16px;"><path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" fill="currentColor"/></svg>
            </button>
            <span class="comment-reply-btn">Reply</span>
          </div>
        </div>
      `;

      const likeBtn = item.querySelector('.comment-like-btn');
      const likeNum = item.querySelector('.comment-like-num');
      let hasLiked = false;
      likeBtn.onclick = () => {
        hasLiked = !hasLiked;
        likeBtn.style.color = hasLiked ? '#3ea6ff' : 'var(--yt-text-muted)';
        const current = parseInt(likeNum.textContent) || (likes || 0);
        likeNum.textContent = hasLiked ? formatCount(current + 1) : (likes > 0 ? formatCount(likes) : '');
      };

      container.appendChild(item);
    });
  });
}

function openWatchView(video, pushHistory = true) {
  currentVideoId = video.id;
  currentVideoData = video;

  if (pushHistory) {
    window.history.pushState({ view: 'watch', videoId: video.id }, '', `?v=${video.id}`);
  }

  ALGO.recordWatch(video);

  const feedView = document.getElementById('feed-view');
  if (feedView) feedView.style.display = 'none';
  const chipsBar = document.getElementById('chips-bar');
  if (chipsBar) chipsBar.style.display = 'none';
  const watchView = document.getElementById('watch-view');
  if (watchView) watchView.style.display = 'block';

  const titleEl = document.getElementById('watch-title');
  if (titleEl) titleEl.textContent = video.title;
  const channelNameEl = document.getElementById('watch-channel-name');
  if (channelNameEl) channelNameEl.textContent = video.uploaderName;
  const channelAvatarEl = document.getElementById('watch-channel-avatar');
  if (channelAvatarEl) channelAvatarEl.src = video.uploaderAvatar;
  const channelSubsEl = document.getElementById('watch-channel-subs');
  if (channelSubsEl) channelSubsEl.textContent = video.subs || '1.2M subscribers';
  const likeCountEl = document.getElementById('watch-like-count');
  if (likeCountEl) likeCountEl.textContent = formatCount(video.likes, '158K');

  loadNativePlayer(video.id, video.title);
  renderRelatedList(video.id);
  fetchComments(video.id);
  fetchStreamDetails(video.id);
  if (window.triggerVideoLogo) window.triggerVideoLogo(30);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function fetchStreamDetails(videoId) {
  try {
    const res = await fetch(`${currentInstance}/streams/${videoId}`);
    if (!res.ok) return;
    const data = await res.json();
    
    if (data.likes) {
      const likeCountEl = document.getElementById('watch-like-count');
      if (likeCountEl) likeCountEl.textContent = formatCount(data.likes);
    }
    if (data.uploaderSubscriberCount) {
      const subsEl = document.getElementById('watch-channel-subs');
      if (subsEl) subsEl.textContent = `${formatCount(data.uploaderSubscriberCount)} subscribers`;
    }
    if (data.uploaderAvatar) {
      const avatarEl = document.getElementById('watch-channel-avatar');
      if (avatarEl) avatarEl.src = data.uploaderAvatar;
    }
    if (data.relatedStreams && data.relatedStreams.length > 0) {
      const related = data.relatedStreams.map(item => parseVideoItem(item));
      renderRelatedListCustom(related, false);
    }
  } catch (e) {
    console.log('Stream details fetch note:', e);
  }
}

function renderRelatedList(excludeId) {
  const list = document.getElementById('related-list');
  if (!list) return;
  list.innerHTML = '';
  const related = DEFAULT_VIDEOS.filter(v => v.id !== excludeId);
  renderRelatedListCustom(related, false);
}

function renderRelatedListCustom(videos, append = false) {
  const list = document.getElementById('related-list');
  if (!list) return;
  if (!append) list.innerHTML = '';

  videos.forEach(v => {
    const item = document.createElement('div');
    item.className = 'related-item';

    item.innerHTML = `
      <div class="related-thumb" style="cursor: pointer;">
        <img src="${v.thumbnail}" alt="${escapeHtml(v.title)}" onerror="if(!this.dataset.step){this.dataset.step=1;this.src='https://i.ytimg.com/vi/${v.id}/mqdefault.jpg';}else if(this.dataset.step==1){this.dataset.step=2;this.src='https://i.ytimg.com/vi/${v.id}/default.jpg';}else{this.src='icon.png';}">
      </div>
      <div class="related-meta" style="cursor: pointer; flex: 1; min-width: 0;">
        <h4 class="related-title">${escapeHtml(v.title)}</h4>
        <div class="related-channel">${escapeHtml(v.uploaderName)}</div>
        <div class="related-views">${v.views}</div>
      </div>
      <div class="related-actions">
        <button class="btn-rel-act btn-rel-priority" title="Ưu tiên phát tiếp theo">⭐</button>
        <button class="btn-rel-act btn-rel-queue" title="Thêm vào bài hát chờ">⏳</button>
        <button class="btn-rel-act btn-rel-more" title="Tùy chọn khác">⋮</button>
      </div>
    `;

    item.querySelector('.related-thumb').onclick = () => openWatchView(v);
    item.querySelector('.related-meta').onclick = () => openWatchView(v);

    item.querySelector('.btn-rel-priority').onclick = (e) => {
      e.stopPropagation();
      addToQueue(v, true);
    };
    item.querySelector('.btn-rel-queue').onclick = (e) => {
      e.stopPropagation();
      addToQueue(v, false);
    };
    item.querySelector('.btn-rel-more').onclick = (e) => {
      e.stopPropagation();
      openSongActionModal(v);
    };

    list.appendChild(item);
  });
}

window.openWatchView = openWatchView;
window.openWatchById = function(id) {
  const v = DEFAULT_VIDEOS.find(x => x.id === id) || {
    id: id,
    title: 'Video',
    uploaderName: 'Smart Tube',
    uploaderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop',
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    duration: '4:00',
    views: '1M views',
    uploaded: 'Gần đây'
  };
  openWatchView(v);
};

function goHome(pushHistory = true) {
  if (pushHistory) {
    window.history.pushState({ view: 'home' }, '', window.location.pathname);
  }
  document.getElementById('watch-view').style.display = 'none';
  document.getElementById('feed-view').style.display = 'block';
  document.getElementById('chips-bar').style.display = 'block';
  
  const container = document.getElementById('player-container');
  if (container) container.innerHTML = '';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function initSmartTube() {
  initSystemTheme();

  window.history.replaceState({ view: 'home' }, '', window.location.pathname);

  // Hiển thị ngay lập tức danh sách video mặc định (0ms delay) tránh xoay vòng
  renderGrid(DEFAULT_VIDEOS);
  getRecommendedFeed().then(videos => {
    if (videos && videos.length > 0) renderGrid(videos);
  }).catch(() => {});

  const logoBtn = document.getElementById('logo-btn');
  if (logoBtn) {
    logoBtn.onclick = (e) => {
      e.preventDefault();
      goHome();
    };
  }

  window.addEventListener('popstate', (e) => {
    const modals = [
      'comments-drawer-backdrop',
      'options-modal-backdrop',
      'donate-modal-backdrop'
    ];
    let modalClosed = false;
    for (const m of modals) {
      const el = document.getElementById(m);
      if (el && el.style.display !== 'none') {
        el.style.display = 'none';
        modalClosed = true;
      }
    }
    if (modalClosed) return;

    const searchOverlay = document.getElementById('mobile-search-overlay');
    if (searchOverlay && searchOverlay.classList.contains('active')) {
      searchOverlay.classList.remove('active');
      return;
    }

    const watchView = document.getElementById('watch-view');
    if (watchView && watchView.style.display !== 'none') {
      goHome(false);
      return;
    }
  });

  window.addEventListener('wheel', (e) => {
    if (window.innerWidth > 800) {
      const watchView = document.getElementById('watch-view');
      if (watchView && watchView.style.display !== 'none') {
        if (e.target.closest('#desktop-comments-list')) {
          return;
        }
        const secondaryCol = document.querySelector('.secondary-column');
        if (secondaryCol) {
          secondaryCol.scrollTop += e.deltaY;
        }
      }
    }
  }, { passive: true });

  const searchForm = document.getElementById('search-form');
  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-search');

  if (searchInput && clearBtn) {
    searchInput.addEventListener('input', () => {
      clearBtn.style.display = searchInput.value ? 'flex' : 'none';
    });

    clearBtn.onclick = () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      searchInput.focus();
    };
  }

  if (searchForm && searchInput) {
    searchForm.onsubmit = async (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (!q) return;

      goHome();
      const grid = document.getElementById('video-grid');
      if (grid) grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--yt-text-muted);">Searching YouTube...</div>';
      
      const results = await fetchVideos(q);
      renderGrid(results);
    };
  }

  const mobileSearchBtn = document.getElementById('mobile-search-toggle');
  const mobileSearchOverlay = document.getElementById('mobile-search-overlay');
  const mobileSearchBack = document.getElementById('mobile-search-back');
  const mobileSearchForm = document.getElementById('mobile-search-form');
  const mobileSearchInput = document.getElementById('mobile-search-input');

  if (mobileSearchBtn && mobileSearchOverlay && mobileSearchInput) {
    mobileSearchBtn.onclick = () => {
      mobileSearchOverlay.classList.add('active');
      mobileSearchInput.focus();
    };
  }

  if (mobileSearchBack && mobileSearchOverlay && mobileSearchInput) {
    mobileSearchBack.onclick = () => {
      mobileSearchOverlay.classList.remove('active');
      mobileSearchInput.value = '';
    };
  }

  if (mobileSearchForm && mobileSearchInput) {
    mobileSearchForm.onsubmit = async (e) => {
      e.preventDefault();
      const q = mobileSearchInput.value.trim();
      if (!q) return;

      if (mobileSearchOverlay) mobileSearchOverlay.classList.remove('active');
      goHome();
      const grid = document.getElementById('video-grid');
      if (grid) grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--yt-text-muted);">Searching YouTube...</div>';
      
      const results = await fetchVideos(q);
      renderGrid(results);
    };
  }

  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => {
    chip.onclick = async () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const cat = chip.dataset.category;
      currentCategory = cat;
      feedPage = 1;
      goHome();
      const grid = document.getElementById('video-grid');
      if (cat.includes('Phim') || cat.includes('Hoạt Hình')) {
        renderGrid(DEFAULT_MOVIE_VIDEOS);
      } else if (cat.includes('Nhạc') || cat.includes('Remix') || cat.includes('Bolero')) {
        renderGrid(DEFAULT_MUSIC_VIDEOS);
      } else if (cat.includes('Karaoke')) {
        renderGrid(DEFAULT_KARAOKE_VIDEOS);
      } else {
        renderGrid(DEFAULT_VIDEOS);
      }

      fetchVideos('', cat).then(results => {
        if (results && results.length > 0) renderGrid(results);
      }).catch(() => {});
    };
  });

  // Infinite scroll & Manual Load More next loaders
  async function triggerLoadMoreFeed(manual = false) {
    if (isFeedLoading) return;
    const feedView = document.getElementById('feed-view');
    if (!feedView || feedView.style.display === 'none') return;

    isFeedLoading = true;
    feedPage++;
    const loader = document.getElementById('feed-loader');
    const btn = document.getElementById('btn-feed-load-more');
    if (loader) loader.style.display = 'flex';
    if (btn) {
      btn.classList.add('loading');
      const label = btn.querySelector('.btn-load-more-label');
      if (label) label.textContent = 'Đang Tải Thêm Video Tức Khắc...';
    }

    try {
      const interests = ALGO.getTopInterests();
      const nextTopic = interests[feedPage % (interests.length || 1)] || 'nhạc trẻ remix hot';
      const isMovie = currentCategory && (currentCategory.includes('Phim') || currentCategory.includes('Hoạt Hình'));
      const query = (currentCategory === 'All') ? nextTopic : (isMovie ? `${currentCategory} mới nhất` : currentCategory);
      const moreVideos = await fetchVideos(query);
      if (moreVideos && moreVideos.length > 0) {
        renderGrid(moreVideos, true);
        if (manual) showToast('Đã tải thêm video mới tức khắc!', 'success');
      } else if (manual) {
        showToast('Đang cập nhật video mới...', 'info');
      }
    } catch (e) {
      console.warn('Feed load more note:', e);
    } finally {
      if (loader) loader.style.display = 'none';
      if (btn) {
        btn.classList.remove('loading');
        const label = btn.querySelector('.btn-load-more-label');
        if (label) label.textContent = 'Tiếp Theo • Tải Thêm Video Tức Khắc';
      }
      isFeedLoading = false;
    }
  }

  let isKaraokeLoadingMore = false;
  let karaokePage = 1;
  async function triggerLoadMoreKaraoke(manual = false) {
    if (isKaraokeLoadingMore) return;
    const karaokeView = document.getElementById('karaoke-view');
    if (!karaokeView || karaokeView.style.display === 'none') return;

    const grid = document.getElementById('karaoke-video-grid');
    const loader = document.getElementById('karaoke-loader');
    const btn = document.getElementById('btn-karaoke-load-more');
    if (!grid) return;

    isKaraokeLoadingMore = true;
    karaokePage++;
    if (loader) loader.style.display = 'flex';
    if (btn) {
      btn.classList.add('loading');
      const label = btn.querySelector('.btn-load-more-label');
      if (label) label.textContent = 'Đang Tải Thêm Bài Hát...';
    }

    try {
      const activeChip = document.querySelector('.karaoke-chip.active');
      const baseFilter = activeChip ? activeChip.getAttribute('data-filter') : 'karaoke';
      const extraKeywords = [
        'chọn lọc hay nhất',
        'mới nhất 2026',
        'beat chuẩn chất lượng cao',
        'song ca nam nữ',
        'trữ tình quê hương',
        'remix sôi động'
      ];
      const query = `${baseFilter} ${extraKeywords[karaokePage % extraKeywords.length]}`;
      const moreKaraoke = await fetchVideos(query);
      if (moreKaraoke && moreKaraoke.length > 0) {
        renderKaraokeList(grid, moreKaraoke, true);
        if (manual) showToast('Đã tải thêm bài hát karaoke!', 'success');
      }
    } catch (e) {
      console.warn('Karaoke load more note:', e);
    } finally {
      if (loader) loader.style.display = 'none';
      if (btn) {
        btn.classList.remove('loading');
        const label = btn.querySelector('.btn-load-more-label');
        if (label) label.textContent = 'Tiếp Theo • Tải Thêm Bài Hát Karaoke';
      }
      isKaraokeLoadingMore = false;
    }
  }

  let isRelatedLoadingMore = false;
  async function triggerLoadMoreRelated(manual = false) {
    if (isRelatedLoadingMore) return;
    const watchView = document.getElementById('watch-view');
    if (!watchView || watchView.style.display === 'none' || !currentVideoData) return;

    isRelatedLoadingMore = true;
    const relLoader = document.getElementById('related-loader');
    const btn = document.getElementById('btn-related-load-more');
    if (relLoader) relLoader.style.display = 'flex';
    if (btn) {
      btn.classList.add('loading');
      const label = btn.querySelector('.btn-load-more-label');
      if (label) label.textContent = 'Đang Tải Video Gợi Ý...';
    }

    try {
      const query = currentVideoData.uploaderName || 'nhạc hay tuyển chọn';
      const moreRelated = await fetchVideos(query);
      if (moreRelated && moreRelated.length > 0) {
        renderRelatedListCustom(moreRelated, true);
        if (manual) showToast('Đã tải thêm video gợi ý!', 'success');
      }
    } catch (e) {
      console.warn('Related load more note:', e);
    } finally {
      if (relLoader) relLoader.style.display = 'none';
      if (btn) {
        btn.classList.remove('loading');
        const label = btn.querySelector('.btn-load-more-label');
        if (label) label.textContent = 'Tiếp Theo • Xem Thêm Gợi Ý';
      }
      isRelatedLoadingMore = false;
    }
  }

  // Load More Next Buttons (Manual click for immediate fetching)
  const btnFeedLoadMore = document.getElementById('btn-feed-load-more');
  if (btnFeedLoadMore) {
    btnFeedLoadMore.onclick = () => triggerLoadMoreFeed(true);
  }

  const btnKaraokeLoadMore = document.getElementById('btn-karaoke-load-more');
  if (btnKaraokeLoadMore) {
    btnKaraokeLoadMore.onclick = () => triggerLoadMoreKaraoke(true);
  }

  const btnRelatedLoadMore = document.getElementById('btn-related-load-more');
  if (btnRelatedLoadMore) {
    btnRelatedLoadMore.onclick = () => triggerLoadMoreRelated(true);
  }

  // Setup IntersectionObserver for smooth auto-loading on scroll end
  if ('IntersectionObserver' in window) {
    const sentinelObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.id === 'feed-sentinel') {
            triggerLoadMoreFeed();
          } else if (entry.target.id === 'karaoke-sentinel') {
            triggerLoadMoreKaraoke();
          } else if (entry.target.id === 'related-sentinel') {
            triggerLoadMoreRelated();
          }
        }
      });
    }, { rootMargin: '300px 0px' });

    const feedSentinel = document.getElementById('feed-sentinel');
    const karaokeSentinel = document.getElementById('karaoke-sentinel');
    const relatedSentinel = document.getElementById('related-sentinel');
    if (feedSentinel) sentinelObserver.observe(feedSentinel);
    if (karaokeSentinel) sentinelObserver.observe(karaokeSentinel);
    if (relatedSentinel) sentinelObserver.observe(relatedSentinel);
  }

  // Window scroll fallback
  window.addEventListener('scroll', () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
      triggerLoadMoreFeed();
      triggerLoadMoreKaraoke();
    }
  });

  const secondaryCol = document.querySelector('.secondary-column');
  if (secondaryCol) {
    secondaryCol.addEventListener('scroll', () => {
      if (secondaryCol.scrollTop + secondaryCol.clientHeight >= secondaryCol.scrollHeight - 300) {
        triggerLoadMoreRelated();
      }
    });
  }

  const commentsPreviewCard = document.getElementById('comments-preview-card');
  const commentsDrawerBackdrop = document.getElementById('comments-drawer-backdrop');
  const closeCommentsDrawerBtn = document.getElementById('close-comments-drawer-btn');

  if (commentsPreviewCard && commentsDrawerBackdrop) {
    commentsPreviewCard.onclick = () => {
      commentsDrawerBackdrop.style.display = 'flex';
    };
  }

  if (closeCommentsDrawerBtn && commentsDrawerBackdrop) {
    closeCommentsDrawerBtn.onclick = () => {
      commentsDrawerBackdrop.style.display = 'none';
    };
  }

  if (commentsDrawerBackdrop) {
    commentsDrawerBackdrop.onclick = (e) => {
      if (e.target === commentsDrawerBackdrop) {
        commentsDrawerBackdrop.style.display = 'none';
      }
    };
  }

  const menuDotsBtn = document.getElementById('menu-dots-btn');
  const optionsBackdrop = document.getElementById('options-modal-backdrop');
  const closeOptionsBtn = document.getElementById('close-options-btn');

  if (menuDotsBtn && optionsBackdrop) {
    menuDotsBtn.onclick = () => {
      optionsBackdrop.style.display = 'flex';
    };
  }

  if (closeOptionsBtn && optionsBackdrop) {
    closeOptionsBtn.onclick = () => {
      optionsBackdrop.style.display = 'none';
    };
  }

  if (optionsBackdrop) {
    optionsBackdrop.onclick = (e) => {
      if (e.target === optionsBackdrop) {
        optionsBackdrop.style.display = 'none';
      }
    };
  }

  const openDonateBtn = document.getElementById('open-donate-btn');
  const donateBackdrop = document.getElementById('donate-modal-backdrop');
  const closeDonateBtn = document.getElementById('close-donate-btn');
  const copyUpiBtn = document.getElementById('copy-upi-btn');
  const saveQrBtn = document.getElementById('save-qr-btn');
  const donateNowBtn = document.getElementById('donate-now-btn');

  if (openDonateBtn && donateBackdrop && optionsBackdrop) {
    openDonateBtn.onclick = () => {
      optionsBackdrop.style.display = 'none';
      donateBackdrop.style.display = 'flex';
    };
  }

  if (closeDonateBtn && donateBackdrop) {
    closeDonateBtn.onclick = () => {
      donateBackdrop.style.display = 'none';
    };
  }

  if (donateBackdrop) {
    donateBackdrop.onclick = (e) => {
      if (e.target === donateBackdrop) {
        donateBackdrop.style.display = 'none';
      }
    };
  }

  if (copyUpiBtn) {
    copyUpiBtn.onclick = () => {
      const upiEl = document.getElementById('upi-id-text');
      const upi = upiEl ? upiEl.textContent.trim() : 'koustubhgaikwad7-1@okaxis';
      copyTextToClipboard(upi);
      copyUpiBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyUpiBtn.textContent = 'Copy';
      }, 2000);
    };
  }

  if (saveQrBtn) {
    saveQrBtn.onclick = () => {
      const a = document.createElement('a');
      a.href = 'upi_qr.png';
      a.download = 'ytxtube_upi_qr.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
  }

  if (donateNowBtn) {
    donateNowBtn.onclick = () => {
      window.location.href = 'upi://pay?pa=koustubhgaikwad7-1@okaxis&pn=YTXTube%20Support&cu=INR';
    };
  }

  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.onclick = () => {
      if (!currentVideoId) return;
      const titleEl = document.getElementById('watch-title');
      const title = titleEl ? titleEl.textContent : 'YTXTube Video';
      const url = `https://www.youtube.com/watch?v=${currentVideoId}`;
      
      if (navigator.share) {
        navigator.share({
          title: title,
          text: title,
          url: url
        }).catch(() => {});
      } else {
        copyTextToClipboard(url);
        const span = shareBtn.querySelector('span');
        if (span) {
          span.textContent = 'Copied!';
          setTimeout(() => { span.textContent = 'Share'; }, 2000);
        }
      }
    };
  }

  const likeBtn = document.getElementById('like-btn');
  let liked = false;
  if (likeBtn) {
    likeBtn.onclick = () => {
      liked = !liked;
      likeBtn.style.color = liked ? '#3ea6ff' : 'var(--yt-text)';
    };
  }

  const dislikeBtn = document.getElementById('dislike-btn');
  let disliked = false;
  if (dislikeBtn) {
    dislikeBtn.onclick = () => {
      disliked = !disliked;
      dislikeBtn.style.color = disliked ? '#3ea6ff' : 'var(--yt-text)';
      if (disliked && liked && likeBtn) {
        liked = false;
        likeBtn.style.color = 'var(--yt-text)';
      }
    };
  }

  // ==========================================================================
  // SMART TUBE VIP (Nguyễn Chí Miền) - FULL FEATURE SUITE
  // ==========================================================================

  // 1. Navigation Tabs
  function switchTab(tabId) {
    document.querySelectorAll('.nav-tab, .b-nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.tab === tabId);
    });
    const feedView = document.getElementById('feed-view');
    const chipsBar = document.getElementById('chips-bar');
    const karaokeView = document.getElementById('karaoke-view');
    const libraryView = document.getElementById('library-view');
    const watchView = document.getElementById('watch-view');

    if (tabId === 'home') {
      if (feedView) feedView.style.display = 'block';
      if (chipsBar) chipsBar.style.display = 'block';
      if (karaokeView) karaokeView.style.display = 'none';
      if (libraryView) libraryView.style.display = 'none';
      if (watchView) watchView.style.display = 'none';
    } else if (tabId === 'karaoke') {
      if (feedView) feedView.style.display = 'none';
      if (chipsBar) chipsBar.style.display = 'none';
      if (karaokeView) karaokeView.style.display = 'block';
      if (libraryView) libraryView.style.display = 'none';
      if (watchView) watchView.style.display = 'none';
      loadKaraokeCategory('karaoke nhạc trẻ');
    } else if (tabId === 'music') {
      if (feedView) feedView.style.display = 'block';
      if (chipsBar) chipsBar.style.display = 'block';
      if (karaokeView) karaokeView.style.display = 'none';
      if (libraryView) libraryView.style.display = 'none';
      if (watchView) watchView.style.display = 'none';
      renderGrid(DEFAULT_MUSIC_VIDEOS);
      fetchVideos('nhạc trẻ remix mới nhất').then(v => {
        if (v && v.length) renderGrid(v);
      }).catch(() => {});
    } else if (tabId === 'library') {
      if (feedView) feedView.style.display = 'none';
      if (chipsBar) chipsBar.style.display = 'none';
      if (karaokeView) karaokeView.style.display = 'none';
      if (libraryView) libraryView.style.display = 'block';
      if (watchView) watchView.style.display = 'none';
      renderLibrarySections();
    }
  }

  document.querySelectorAll('.nav-tab, .b-nav-item').forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  // 2. Karaoke Room Features
  function renderKaraokeList(grid, list, append = false) {
    if (!grid) return;
    if (!append) grid.innerHTML = '';
    list.forEach(v => {
      const card = document.createElement('div');
      card.className = 'video-card karaoke-card';
      card.innerHTML = `
        <div class="thumbnail-box">
          <img src="${v.thumbnail}" alt="${escapeHtml(v.title)}" loading="lazy" onerror="if(!this.dataset.step){this.dataset.step=1;this.src='https://i.ytimg.com/vi/${v.id}/mqdefault.jpg';}else if(this.dataset.step==1){this.dataset.step=2;this.src='https://i.ytimg.com/vi/${v.id}/default.jpg';}else{this.src='icon.png';}">
          <span class="duration-badge">${v.duration}</span>
        </div>
        <div class="card-details">
          <div class="card-meta">
            <h3 class="card-title">${escapeHtml(v.title)}</h3>
            <div class="card-channel">${escapeHtml(v.uploaderName)}</div>
            <div class="karaoke-card-actions" style="display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap;">
              <button class="btn-karaoke-play" style="background: #e50914; color: #fff; border: none; padding: 6px 10px; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 11.5px;">▶ Hát Ngay</button>
              <button class="btn-karaoke-priority" style="background: rgba(255, 179, 0, 0.18); color: #ffb300; border: 1px solid #ffb300; padding: 6px 10px; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 11.5px;">⭐ Ưu Tiên</button>
              <button class="btn-karaoke-wait" style="background: rgba(46, 204, 113, 0.18); color: #2ecc71; border: 1px solid #2ecc71; padding: 6px 10px; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 11.5px;">⏳ Bài Hát Chờ</button>
              <button class="btn-karaoke-cast" style="background: rgba(255,255,255,0.1); color: #fff; border: 1px solid #444; padding: 6px 10px; border-radius: 12px; font-weight: 600; cursor: pointer; font-size: 11.5px;">📺 Lên TV</button>
              <button class="btn-karaoke-more" style="background: rgba(255,255,255,0.08); color: #aaa; border: 1px solid #444; padding: 6px 10px; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 11.5px;">⋮</button>
            </div>
          </div>
        </div>
      `;
      card.querySelector('.btn-karaoke-play').onclick = (e) => {
        e.stopPropagation();
        openWatchView(v);
      };
      card.querySelector('.btn-karaoke-priority').onclick = (e) => {
        e.stopPropagation();
        addToQueue(v, true);
      };
      card.querySelector('.btn-karaoke-wait').onclick = (e) => {
        e.stopPropagation();
        addToQueue(v, false);
      };
      card.querySelector('.btn-karaoke-cast').onclick = (e) => {
        e.stopPropagation();
        castVideoToTv(v);
      };
      card.querySelector('.btn-karaoke-more').onclick = (e) => {
        e.stopPropagation();
        openSongActionModal(v);
      };
      card.querySelector('.thumbnail-box').onclick = () => openWatchView(v);
      card.querySelector('.card-title').onclick = () => openWatchView(v);
      grid.appendChild(card);
    });
  }

  async function loadKaraokeCategory(query) {
    const grid = document.getElementById('karaoke-video-grid');
    const loader = document.getElementById('karaoke-loader');
    if (!grid) return;

    // Render immediately from local karaoke songs so user never waits
    const qLower = (query || '').toLowerCase();
    const fallbackMatches = DEFAULT_KARAOKE_VIDEOS.filter(v => 
      v.title.toLowerCase().includes(qLower) || 
      v.uploaderName.toLowerCase().includes(qLower)
    );
    renderKaraokeList(grid, fallbackMatches.length > 0 ? fallbackMatches : DEFAULT_KARAOKE_VIDEOS);
    if (loader) loader.style.display = 'none';

    // Try online search in background
    fetchVideos(query).then(results => {
      if (results && results.length > 0 && results !== DEFAULT_VIDEOS) {
        renderKaraokeList(grid, results);
      }
    }).catch(() => {});
  }

  document.querySelectorAll('.karaoke-chip').forEach(chip => {
    chip.onclick = () => {
      document.querySelectorAll('.karaoke-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      loadKaraokeCategory(chip.dataset.filter);
    };
  });

  // 3. Play Queue & Next/Previous Management
  let playQueue = [];
  try {
    playQueue = JSON.parse(localStorage.getItem('smarttube_queue') || '[]');
  } catch (e) {
    playQueue = [];
  }

  function updateQueueBadge() {
    const badge = document.getElementById('queue-badge');
    const count = playQueue.length;
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
    const libCount = document.getElementById('lib-queue-count');
    if (libCount) libCount.textContent = count;
  }
  updateQueueBadge();

  function addToQueue(video, priority = false) {
    if (!video || !video.id) return;
    if (priority) {
      playQueue.unshift(video);
      showToast('⭐ Đã ưu tiên phát tiếp theo: ' + video.title, 'priority');
    } else {
      playQueue.push(video);
      showToast('⏳ Đã thêm vào bài hát chờ: ' + video.title, 'queue');
    }
    localStorage.setItem('smarttube_queue', JSON.stringify(playQueue));
    updateQueueBadge();
    renderLibrarySections();
    if (window.broadcastCurrentTvState) window.broadcastCurrentTvState();
  }
  window.addToQueue = addToQueue;

  function playNextSong() {
    if (playQueue.length > 0) {
      const nextVid = playQueue.shift();
      localStorage.setItem('smarttube_queue', JSON.stringify(playQueue));
      updateQueueBadge();
      renderLibrarySections();
      openWatchView(nextVid);
      return;
    }
    const firstRelated = document.querySelector('.related-item');
    if (firstRelated) {
      firstRelated.click();
    }
  }

  function playPrevSong() {
    const history = ALGO.getHistory();
    if (history.length > 1) {
      const prevItem = history[1];
      openWatchView(prevItem);
    }
  }

  // 4. Library Sections (Queue, Favorites, History)
  function renderLibrarySections() {
    // Queue List
    const queueContainer = document.getElementById('queue-list-container');
    if (queueContainer) {
      if (playQueue.length === 0) {
        queueContainer.innerHTML = '<p class="empty-hint">Chưa có bài hát nào trong danh sách chờ phát. Hãy bấm "Ưu Tiên" hoặc "Bài Hát Chờ" khi chọn bài!</p>';
      } else {
        queueContainer.innerHTML = '';
        playQueue.forEach((v, idx) => {
          const item = document.createElement('div');
          item.className = 'saved-tv-card';
          item.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px; cursor: pointer; flex: 1; min-width: 0;">
              <span style="color: #ffc107; font-weight: 800; font-size: 14px;">#${idx + 1}</span>
              <img src="${v.thumbnail || `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}" style="width: 50px; aspect-ratio: 16/9; border-radius: 6px; object-fit: cover;" onerror="this.src='icon.png'">
              <div style="min-width: 0;">
                <div style="font-weight: 700; color: #fff; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(v.title)}</div>
                <div style="font-size: 11.5px; color: #aaa;">${escapeHtml(v.uploaderName || v.channel || '')}</div>
              </div>
            </div>
            <div style="display: flex; gap: 6px; align-items: center;">
              <button class="btn-quick-play" style="background: #e50914; color: #fff; border: none; padding: 6px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">▶ Phát</button>
              ${idx > 0 ? '<button class="btn-quick-promote" style="background: rgba(255, 179, 0, 0.2); color: #ffb300; border: 1px solid #ffb300; padding: 6px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">⭐ Ưu Tiên</button>' : ''}
              <button class="btn-quick-del" style="background: rgba(255, 59, 48, 0.2); color: #ff3b30; border: 1px solid #ff3b30; padding: 6px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">✕ Xóa</button>
            </div>
          `;
          item.querySelector('.btn-quick-play').onclick = (e) => {
            e.stopPropagation();
            playQueue.splice(idx, 1);
            localStorage.setItem('smarttube_queue', JSON.stringify(playQueue));
            updateQueueBadge();
            renderLibrarySections();
            openWatchView(v);
          };
          if (idx > 0) {
            item.querySelector('.btn-quick-promote').onclick = (e) => {
              e.stopPropagation();
              const moved = playQueue.splice(idx, 1)[0];
              playQueue.unshift(moved);
              localStorage.setItem('smarttube_queue', JSON.stringify(playQueue));
              updateQueueBadge();
              renderLibrarySections();
              showToast('⭐ Đã ưu tiên bài này phát kế tiếp: ' + moved.title, 'priority');
              if (window.broadcastCurrentTvState) window.broadcastCurrentTvState();
            };
          }
          item.querySelector('.btn-quick-del').onclick = (e) => {
            e.stopPropagation();
            playQueue.splice(idx, 1);
            localStorage.setItem('smarttube_queue', JSON.stringify(playQueue));
            updateQueueBadge();
            renderLibrarySections();
            showToast('Đã xóa khỏi danh sách chờ: ' + v.title, 'info');
            if (window.broadcastCurrentTvState) window.broadcastCurrentTvState();
          };
          item.onclick = () => openWatchView(v);
          queueContainer.appendChild(item);
        });
      }
    }

    // Favorites List
    const favContainer = document.getElementById('fav-list-container');
    if (favContainer) {
      const favs = JSON.parse(localStorage.getItem('smarttube_favs') || '[]');
      if (favs.length === 0) {
        favContainer.innerHTML = '<p class="empty-hint">Chưa có video yêu thích nào.</p>';
      } else {
        favContainer.innerHTML = '';
        favs.forEach((v, idx) => {
          const item = document.createElement('div');
          item.className = 'saved-tv-card';
          item.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px; cursor: pointer;">
              <span style="color: #ff3b30; font-size: 16px;">❤️</span>
              <div>
                <div style="font-weight: 700; color: #fff; font-size: 14px;">${escapeHtml(v.title)}</div>
                <div style="font-size: 12px; color: #aaa;">${escapeHtml(v.uploaderName || '')}</div>
              </div>
            </div>
            <button class="btn-quick-connect">Phát</button>
          `;
          item.onclick = () => openWatchView(v);
          favContainer.appendChild(item);
        });
      }
    }

    // History List
    const histContainer = document.getElementById('history-list-container');
    if (histContainer) {
      const history = ALGO.getHistory();
      if (history.length === 0) {
        histContainer.innerHTML = '<p class="empty-hint">Chưa có lịch sử xem video.</p>';
      } else {
        histContainer.innerHTML = '';
        history.slice(0, 15).forEach((v) => {
          const item = document.createElement('div');
          item.className = 'saved-tv-card';
          item.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px; cursor: pointer;">
              <span style="color: #00d2d3; font-size: 16px;">⏱</span>
              <div>
                <div style="font-weight: 700; color: #fff; font-size: 14px;">${escapeHtml(v.title)}</div>
                <div style="font-size: 12px; color: #aaa;">${escapeHtml(v.uploader || '')}</div>
              </div>
            </div>
            <button class="btn-quick-connect">Xem lại</button>
          `;
          item.onclick = () => openWatchView(v);
          histContainer.appendChild(item);
        });
      }
    }
  }

  const clearQueueBtn = document.getElementById('clear-queue-btn');
  if (clearQueueBtn) {
    clearQueueBtn.onclick = () => {
      playQueue = [];
      localStorage.setItem('smarttube_queue', '[]');
      updateQueueBadge();
      renderLibrarySections();
    };
  }

  const clearHistBtn = document.getElementById('clear-history-btn');
  if (clearHistBtn) {
    clearHistBtn.onclick = () => {
      localStorage.setItem('ytxtube_history', '[]');
      renderLibrarySections();
    };
  }

  // 5. TV Remote Modal & Control (WebSocket Architecture & 0ms Sync)
  let pairedTvIp = localStorage.getItem('smarttube_tv_ip') || '';
  let pairedTvPin = localStorage.getItem('smarttube_tv_pin') || '';
  let isTvConnected = !!pairedTvIp;
  let tvSocket = null;
  let tvSyncedState = null;

  function updateTvStatusUI() {
    const statusTitle = document.getElementById('tv-connection-title');
    const statusDot = document.getElementById('tv-status-dot');
    const disconnectBtn = document.getElementById('tv-disconnect-btn');
    const indicator = document.getElementById('tv-status-indicator');
    const savedCard = document.getElementById('saved-tv-card');
    const savedIpText = document.getElementById('saved-tv-ip-text');

    if (isTvConnected && pairedTvIp) {
      if (statusTitle) statusTitle.textContent = `ĐANG KẾT NỐI: TV (${pairedTvIp})`;
      if (statusDot) statusDot.classList.add('connected');
      if (disconnectBtn) disconnectBtn.style.display = 'inline-block';
      if (indicator) {
        indicator.textContent = 'TV (ON)';
        indicator.style.color = '#2ecc71';
      }
    } else {
      if (statusTitle) statusTitle.textContent = 'CHƯA KẾT NỐI TV';
      if (statusDot) statusDot.classList.remove('connected');
      if (disconnectBtn) disconnectBtn.style.display = 'none';
      if (indicator) {
        indicator.textContent = 'Ghép TV';
        indicator.style.color = '';
      }
    }

    if (savedCard && savedIpText) {
      if (pairedTvIp) {
        savedCard.style.display = 'flex';
        savedIpText.textContent = `${pairedTvIp} (PIN: ${pairedTvPin || '******'})`;
      } else {
        savedCard.style.display = 'none';
      }
    }
  }
  updateTvStatusUI();

  function connectTvWebSocket(ip, pin, callback) {
    if (!ip) return;
    if (tvSocket) {
      try { tvSocket.close(); } catch (_) {}
      tvSocket = null;
    }
    const wsUrl = `ws://${ip}:8888`;
    console.log('[TV Remote] Kết nối tới:', wsUrl);
    try {
      tvSocket = new WebSocket(wsUrl);
      tvSocket.onopen = () => {
        console.log('[TV Remote] WebSocket đã mở, gửi bắt tay xác thực PIN...');
        tvSocket.send(JSON.stringify({
          type: 'AUTH_HANDSHAKE',
          pin: pin || '',
          clientName: 'SmartTube Mac/Web Client'
        }));
      };
      tvSocket.onmessage = (e) => {
        try {
          const msg = JSON.parse(e.data);
          if (msg.type === 'AUTH_SUCCESS') {
            console.log('[TV Remote] Xác thực thành công!');
            isTvConnected = true;
            pairedTvIp = ip;
            pairedTvPin = pin;
            localStorage.setItem('smarttube_tv_ip', ip);
            if (pin) localStorage.setItem('smarttube_tv_pin', pin);
            updateTvStatusUI();
            if (callback) callback(true, 'Kết nối thành công!');
          } else if (msg.type === 'AUTH_FAILED') {
            console.warn('[TV Remote] Xác thực thất bại:', msg.reason);
            isTvConnected = false;
            updateTvStatusUI();
            if (callback) callback(false, msg.reason || 'Mã PIN 6 số không đúng!');
          } else if (msg.type === 'SYNC_STATE') {
            tvSyncedState = msg;
            renderTvSyncedPlayback(msg);
          }
        } catch (err) {
          console.warn('[TV Remote] Lỗi phân tích gói tin:', err);
        }
      };
      tvSocket.onerror = (err) => {
        console.warn('[TV Remote] Lỗi kết nối WebSocket:', err);
        if (callback) callback(false, 'Không thể kết nối tới TV. Kiểm tra TV đã mở app & cùng mạng Wi-Fi.');
      };
      tvSocket.onclose = () => {
        console.log('[TV Remote] Kết nối TV đã đóng.');
      };
    } catch (e) {
      console.error('[TV Remote] Khởi tạo WebSocket lỗi:', e);
      if (callback) callback(false, e.message);
    }
  }

  function renderTvSyncedPlayback(state) {
    if (!state) return;
    const playPauseBtn = document.getElementById('remote-playpause');
    if (playPauseBtn) {
      const span = playPauseBtn.querySelector('span');
      if (span) span.textContent = state.isPlaying ? 'Tạm Dừng' : 'Phát';
    }
  }

  // Tự động kết nối lại nếu đã lưu TV
  if (pairedTvIp) {
    connectTvWebSocket(pairedTvIp, pairedTvPin);
  }

  function sendTvCommand(action, params = {}) {
    if (!pairedTvIp) {
      alert('Vui lòng ghép nối với TV trước!');
      const tvModal = document.getElementById('tv-modal-backdrop');
      if (tvModal) tvModal.style.display = 'flex';
      const pairTab = document.getElementById('tab-tv-pair');
      if (pairTab) pairTab.click();
      return false;
    }
    const payload = JSON.stringify({ command: action, ...params });
    if (tvSocket && tvSocket.readyState === WebSocket.OPEN) {
      tvSocket.send(payload);
      return true;
    } else {
      connectTvWebSocket(pairedTvIp, pairedTvPin, (success) => {
        if (success && tvSocket && tvSocket.readyState === WebSocket.OPEN) {
          tvSocket.send(payload);
        }
      });
      return true;
    }
  }

  function castVideoToTv(video) {
    if (!isTvConnected) {
      const tvModal = document.getElementById('tv-modal-backdrop');
      if (tvModal) tvModal.style.display = 'flex';
      const pairTab = document.getElementById('tab-tv-pair');
      if (pairTab) pairTab.click();
      return;
    }
    sendTvCommand('PLAY_IMMEDIATELY', {
      videoId: video.id,
      title: video.title,
      author: video.channel || video.author || '',
      thumbnailUrl: video.thumbnail || ''
    });
    alert(`Đã phát lên TV (${pairedTvIp}): ${video.title}`);
  }

  // TV Modal Triggers
  const tvBtn = document.getElementById('tv-remote-btn');
  const tvModalBackdrop = document.getElementById('tv-modal-backdrop');
  const closeTvBtn = document.getElementById('close-tv-btn');
  const tvDisconnectBtn = document.getElementById('tv-disconnect-btn');

  if (tvBtn && tvModalBackdrop) {
    tvBtn.onclick = () => {
      tvModalBackdrop.style.display = 'flex';
      updateTvStatusUI();
    };
  }
  if (closeTvBtn && tvModalBackdrop) {
    closeTvBtn.onclick = () => { tvModalBackdrop.style.display = 'none'; };
  }
  if (tvModalBackdrop) {
    tvModalBackdrop.onclick = (e) => {
      if (e.target === tvModalBackdrop) tvModalBackdrop.style.display = 'none';
    };
  }
  if (tvDisconnectBtn) {
    tvDisconnectBtn.onclick = () => {
      isTvConnected = false;
      pairedTvIp = '';
      pairedTvPin = '';
      localStorage.removeItem('smarttube_tv_ip');
      localStorage.removeItem('smarttube_tv_pin');
      updateTvStatusUI();
      alert('Đã ngắt kết nối với TV.');
    };
  }

  // TV Tabs
  const tabTvRemote = document.getElementById('tab-tv-remote');
  const tabTvPair = document.getElementById('tab-tv-pair');
  const tvRemoteContent = document.getElementById('tv-remote-content');
  const tvPairContent = document.getElementById('tv-pair-content');

  if (tabTvRemote && tabTvPair) {
    tabTvRemote.onclick = () => {
      tabTvRemote.classList.add('active');
      tabTvPair.classList.remove('active');
      if (tvRemoteContent) tvRemoteContent.style.display = 'block';
      if (tvPairContent) tvPairContent.style.display = 'none';
    };
    tabTvPair.onclick = () => {
      tabTvPair.classList.add('active');
      tabTvRemote.classList.remove('active');
      if (tvRemoteContent) tvRemoteContent.style.display = 'none';
      if (tvPairContent) tvPairContent.style.display = 'block';
    };
  }

  // D-Pad and Action Buttons
  const dpadUp = document.getElementById('dpad-up');
  const dpadDown = document.getElementById('dpad-down');
  const dpadLeft = document.getElementById('dpad-left');
  const dpadRight = document.getElementById('dpad-right');
  const dpadOk = document.getElementById('dpad-ok');

  if (dpadUp) dpadUp.onclick = () => sendTvCommand('keyUp');
  if (dpadDown) dpadDown.onclick = () => sendTvCommand('keyDown');
  if (dpadLeft) dpadLeft.onclick = () => sendTvCommand('keyLeft');
  if (dpadRight) dpadRight.onclick = () => sendTvCommand('keyRight');
  if (dpadOk) dpadOk.onclick = () => sendTvCommand('keyEnter');

  const remoteBack = document.getElementById('remote-back');
  const remotePlayPause = document.getElementById('remote-playpause');
  const remoteHome = document.getElementById('remote-home');
  const remoteVolDown = document.getElementById('remote-voldown');
  const remoteVolUp = document.getElementById('remote-volup');
  const remoteNext = document.getElementById('remote-next');

  if (remoteBack) remoteBack.onclick = () => sendTvCommand('keyBack');
  if (remotePlayPause) remotePlayPause.onclick = () => sendTvCommand('playPause');
  if (remoteHome) remoteHome.onclick = () => sendTvCommand('keyHome');
  if (remoteVolDown) remoteVolDown.onclick = () => sendTvCommand('volumeDown');
  if (remoteVolUp) remoteVolUp.onclick = () => sendTvCommand('volumeUp');
  if (remoteNext) remoteNext.onclick = () => sendTvCommand('next');

  // Pair TV Form
  const btnPairTv = document.getElementById('btn-pair-tv');
  const tvIpInput = document.getElementById('tv-ip-input');
  const tvPinInput = document.getElementById('tv-pin-input');
  const btnReconnectSaved = document.getElementById('btn-reconnect-saved');

  if (btnPairTv && tvIpInput) {
    btnPairTv.onclick = () => {
      const ip = tvIpInput.value.trim();
      const pin = tvPinInput ? tvPinInput.value.trim() : '';
      if (!ip) {
        alert('Vui lòng nhập địa chỉ IP của TV (Ví dụ: 192.168.101.9)');
        return;
      }
      btnPairTv.textContent = 'Đang ghép nối WebSocket...';
      connectTvWebSocket(ip, pin, (success, msg) => {
        if (success) {
          btnPairTv.textContent = '✓ Ghép Nối Thành Công!';
          setTimeout(() => {
            btnPairTv.innerHTML = '<svg viewBox="0 0 24 24" class="yt-icon" style="width: 20px; height: 20px;"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" fill="currentColor"/></svg><span>Ghép Nối Với TV</span>';
            if (tabTvRemote) tabTvRemote.click();
          }, 800);
        } else {
          alert(msg || ('Không thể kết nối đến IP TV: ' + ip + '. Hãy đảm bảo TV và máy đang cùng mạng Wi-Fi và TV đã bật Chế Độ Receiver.'));
          btnPairTv.innerHTML = '<svg viewBox="0 0 24 24" class="yt-icon" style="width: 20px; height: 20px;"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" fill="currentColor"/></svg><span>Ghép Nối Với TV</span>';
        }
      });
    };
  }

  if (btnReconnectSaved) {
    btnReconnectSaved.onclick = () => {
      if (pairedTvIp) {
        connectTvWebSocket(pairedTvIp, pairedTvPin, (success) => {
          if (success) {
            if (tabTvRemote) tabTvRemote.click();
          } else {
            alert('Không thể kết nối lại TV đã lưu. Vui lòng kiểm tra TV đã bật.');
          }
        });
      }
    };
  }

  // ========================================================================
  // 5.1 CHẾ ĐỘ TV RECEIVER & TỰ ĐỘNG DÒ TÌM TV TRONG MẠNG WI-FI (LAN SCAN)
  // ========================================================================
  const hasMacNativeReceiver = !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nativeTvReceiver);
  const hasMacNativeScanner = !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nativeTvScanner);

  const tvReceiverToggle = document.getElementById('tv-receiver-toggle');
  const receiverStatusBox = document.getElementById('receiver-status-box');
  const receiverOffBox = document.getElementById('receiver-off-box');
  const receiverIpDisplay = document.getElementById('receiver-ip-display');
  const receiverPinDisplay = document.getElementById('receiver-pin-display');
  const receiverQrImg = document.getElementById('receiver-qr-img');
  const receiverClientsCount = document.getElementById('receiver-clients-count');
  const btnRefreshPin = document.getElementById('btn-refresh-pin');

  const btnScanTv = document.getElementById('btn-scan-tv');
  const scanLoading = document.getElementById('tv-scan-loading');
  const discoveredList = document.getElementById('discovered-tvs-list');

  let receiverPin = localStorage.getItem('smarttube_receiver_pin') || String(Math.floor(100000 + Math.random() * 900000));
  let isTvReceiverActive = localStorage.getItem('smarttube_receiver_enabled') === 'true';

  function updateTvReceiverUI(status) {
    if (!receiverStatusBox || !receiverOffBox) return;
    const isRunning = status && status.running;
    isTvReceiverActive = isRunning;
    if (tvReceiverToggle) tvReceiverToggle.checked = isRunning;

    if (isRunning) {
      receiverStatusBox.style.display = 'block';
      receiverOffBox.style.display = 'none';
      const ip = status.ip || '192.168.1.1';
      const pin = status.pin || receiverPin;
      if (receiverIpDisplay) receiverIpDisplay.textContent = ip;
      if (receiverPinDisplay) receiverPinDisplay.textContent = pin;
      if (receiverClientsCount) {
        const count = status.clientsCount || 0;
        receiverClientsCount.textContent = `${count} điện thoại đang kết nối`;
      }
      if (receiverQrImg) {
        const qrData = encodeURIComponent(`smarttube://pair?ip=${ip}&port=8888&pin=${pin}`);
        receiverQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${qrData}`;
      }
    } else {
      receiverStatusBox.style.display = 'none';
      receiverOffBox.style.display = 'block';
    }
  }

  // Hook Native Swift Callbacks
  window.onTvReceiverStatus = function(status) {
    console.log('[Mac TV Receiver] Trạng thái:', status);
    updateTvReceiverUI(status);
  };

  window.handleRemoteTvCommand = function(action, params) {
    console.log('[Mac TV Receiver] Nhận lệnh từ remote:', action, params);
    params = params || {};
    switch (action) {
      case 'PLAY_IMMEDIATELY':
        if (params.videoId || params.id) {
          openWatchById(params.videoId || params.id);
          showToast(`📺 TV Remote: Đang phát "${params.title || 'bài hát'}"`, 'tv');
        }
        break;
      case 'PLAY_NEXT':
        if (params.videoId || params.id) {
          const v = {
            id: params.videoId || params.id,
            title: params.title || 'Bài hát',
            uploaderName: params.channel || params.author || 'TV Remote',
            thumbnail: params.thumbnailUrl || params.thumbnail || `https://i.ytimg.com/vi/${params.videoId || params.id}/hqdefault.jpg`,
            duration: params.duration || '4:00'
          };
          addToQueue(v, true);
          showToast(`⭐ TV Remote: Đã ưu tiên phát tiếp theo: "${v.title}"`, 'priority');
        }
        break;
      case 'ADD_QUEUE':
      case 'ADD_TO_QUEUE':
        if (params.videoId || params.id) {
          const v = {
            id: params.videoId || params.id,
            title: params.title || 'Bài hát',
            uploaderName: params.channel || params.author || 'TV Remote',
            thumbnail: params.thumbnailUrl || params.thumbnail || `https://i.ytimg.com/vi/${params.videoId || params.id}/hqdefault.jpg`,
            duration: params.duration || '4:00'
          };
          addToQueue(v, false);
          showToast(`⏳ TV Remote: Đã thêm vào bài hát chờ: "${v.title}"`, 'queue');
        }
        break;
      case 'REMOVE_QUEUE_ITEM':
        if (params.videoId || params.id) {
          const targetId = params.videoId || params.id;
          playQueue = playQueue.filter(x => x.id !== targetId);
          localStorage.setItem('smarttube_queue', JSON.stringify(playQueue));
          updateQueueBadge();
          renderLibrarySections();
        }
        break;
      case 'CLEAR_QUEUE':
        playQueue = [];
        localStorage.setItem('smarttube_queue', JSON.stringify(playQueue));
        updateQueueBadge();
        renderLibrarySections();
        showToast('Đã xóa toàn bộ hàng đợi', 'info');
        break;
      case 'PLAY':
      case 'playPause':
        if (ytPlayer && ytPlayer.playVideo) ytPlayer.playVideo();
        break;
      case 'PAUSE':
        if (ytPlayer && ytPlayer.pauseVideo) ytPlayer.pauseVideo();
        break;
      case 'NEXT':
      case 'next':
        playNextSong();
        break;
      case 'PREV':
      case 'PREVIOUS':
        playPrevSong();
        break;
      case 'FF10':
        if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.seekTo) {
          ytPlayer.seekTo(ytPlayer.getCurrentTime() + 10);
        }
        break;
      case 'REW10':
        if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.seekTo) {
          ytPlayer.seekTo(Math.max(0, ytPlayer.getCurrentTime() - 10));
        }
        break;
      case 'SEEK':
        if (ytPlayer && ytPlayer.seekTo && params.seconds !== undefined) {
          ytPlayer.seekTo(params.seconds);
        }
        break;
      case 'volumeUp':
        if (ytPlayer && ytPlayer.getVolume && ytPlayer.setVolume) {
          ytPlayer.setVolume(Math.min(100, ytPlayer.getVolume() + 10));
        }
        break;
      case 'volumeDown':
        if (ytPlayer && ytPlayer.getVolume && ytPlayer.setVolume) {
          ytPlayer.setVolume(Math.max(0, ytPlayer.getVolume() - 10));
        }
        break;
    }
    window.broadcastCurrentTvState();
  };

  window.broadcastCurrentTvState = function() {
    const title = document.getElementById('watch-title')?.textContent || '';
    const state = {
      type: 'SYNC_STATE',
      state: {
        currentVideo: {
          id: currentVideoId || '',
          title: title,
          duration: '5:00',
          isKaraoke: title.toLowerCase().includes('karaoke')
        },
        isPlaying: true,
        positionSec: (ytPlayer && ytPlayer.getCurrentTime) ? Math.floor(ytPlayer.getCurrentTime()) : 0,
        durationSec: (ytPlayer && ytPlayer.getDuration) ? Math.floor(ytPlayer.getDuration()) : 300,
        queue: playQueue.map(item => ({
          videoId: item.id,
          id: item.id,
          title: item.title,
          channel: item.uploaderName || item.channel || '',
          author: item.uploaderName || item.channel || '',
          thumbnailUrl: item.thumbnail || '',
          duration: item.duration || ''
        }))
      },
      timestamp: Date.now()
    };
    if (hasMacNativeReceiver) {
      window.webkit.messageHandlers.nativeTvReceiver.postMessage({ action: 'syncState', state: state });
    }
  };

  // Toggle TV Receiver
  if (tvReceiverToggle) {
    tvReceiverToggle.onchange = (e) => {
      const enabled = e.target.checked;
      localStorage.setItem('smarttube_receiver_enabled', enabled ? 'true' : 'false');
      if (hasMacNativeReceiver) {
        window.webkit.messageHandlers.nativeTvReceiver.postMessage({
          action: enabled ? 'start' : 'stop',
          pin: receiverPin
        });
      } else {
        updateTvReceiverUI({ running: enabled, ip: window.location.hostname || '127.0.0.1', port: 8888, pin: receiverPin });
      }
    };

    // Auto-start receiver if previously enabled
    if (isTvReceiverActive && hasMacNativeReceiver) {
      setTimeout(() => {
        window.webkit.messageHandlers.nativeTvReceiver.postMessage({ action: 'start', pin: receiverPin });
      }, 500);
    }
  }

  // Refresh PIN Button
  if (btnRefreshPin) {
    btnRefreshPin.onclick = () => {
      receiverPin = String(Math.floor(100000 + Math.random() * 900000));
      localStorage.setItem('smarttube_receiver_pin', receiverPin);
      if (hasMacNativeReceiver) {
        window.webkit.messageHandlers.nativeTvReceiver.postMessage({ action: 'stop' });
        setTimeout(() => {
          window.webkit.messageHandlers.nativeTvReceiver.postMessage({ action: 'start', pin: receiverPin });
        }, 150);
      } else {
        updateTvReceiverUI({ running: isTvReceiverActive, ip: '127.0.0.1', port: 8888, pin: receiverPin });
      }
    };
  }

  // ========================================================================
  // LAN TV AUTO-DISCOVERY SCANNER
  // ========================================================================
  let discoveredTvs = [];

  function renderDiscoveredTvs() {
    if (!discoveredList) return;
    if (discoveredTvs.length === 0) {
      discoveredList.innerHTML = '<div style="padding: 12px; font-size: 11px; color: var(--yt-text-muted); text-align: center;">Chưa tìm thấy Smart TV nào khác trong mạng Wi-Fi. Hãy đảm bảo TV đã mở Smart Tube.</div>';
      return;
    }
    discoveredList.innerHTML = '';
    discoveredTvs.forEach(tv => {
      const item = document.createElement('div');
      item.className = 'discovered-tv-item';
      item.innerHTML = `
        <div class="discovered-tv-info">
          <span class="discovered-tv-name">📺 ${escapeHtml(tv.name || 'Smart Tube TV')}</span>
          <span class="discovered-tv-ip">${tv.ip}:8888 ${tv.pin ? '• PIN: ' + tv.pin : ''}</span>
        </div>
        <button class="btn-connect-discovered" data-ip="${tv.ip}" data-pin="${tv.pin || ''}">Kết Nối Ngay</button>
      `;
      const btn = item.querySelector('.btn-connect-discovered');
      if (btn) {
        btn.onclick = () => {
          if (tvIpInput) tvIpInput.value = tv.ip;
          if (tvPinInput && tv.pin) tvPinInput.value = tv.pin;
          if (btnPairTv) btnPairTv.click();
        };
      }
      discoveredList.appendChild(item);
    });
  }

  window.onTvDiscovered = function(tv) {
    if (!tv || !tv.ip) return;
    const exists = discoveredTvs.some(x => x.ip === tv.ip);
    if (!exists) {
      discoveredTvs.push(tv);
      renderDiscoveredTvs();
    }
  };

  window.onTvScanComplete = function() {
    if (scanLoading) scanLoading.style.display = 'none';
    const scanBtnText = document.getElementById('scan-btn-text');
    if (scanBtnText) scanBtnText.textContent = 'Quét Tìm TV';
    renderDiscoveredTvs();
  };

  if (btnScanTv) {
    btnScanTv.onclick = () => {
      discoveredTvs = [];
      if (scanLoading) scanLoading.style.display = 'flex';
      const scanBtnText = document.getElementById('scan-btn-text');
      if (scanBtnText) scanBtnText.textContent = 'Đang Dò Tìm...';

      if (hasMacNativeScanner) {
        window.webkit.messageHandlers.nativeTvScanner.postMessage({ action: 'scan' });
      } else {
        // Fallback LAN probe via WebSocket test
        setTimeout(() => {
          window.onTvScanComplete();
        }, 1500);
      }
    };
  }

  // 6. Optimized Vietnamese Voice Search (macOS Native Bridge, Web Speech API & Smart Fallback)
  let isListeningVoice = false;
  const voiceModal = document.getElementById('voice-modal-backdrop');
  const transcriptEl = document.getElementById('voice-transcript');
  const statusEl = document.getElementById('voice-status-text');
  const btn1 = document.getElementById('voice-search-btn');
  const btn2 = document.getElementById('mobile-voice-btn');
  const cancelBtn = document.getElementById('voice-cancel-btn');

  const hasMacNativeVoice = !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.nativeVoiceSearch);
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  let recognition = null;
  if (SpeechRec) {
    try {
      recognition = new SpeechRec();
      recognition.lang = 'vi-VN';
      recognition.interimResults = true;
      recognition.continuous = false;
    } catch (e) {}
  }

  function handleVoiceSpokenText(text, isFinal) {
    if (transcriptEl) transcriptEl.textContent = text;
    if (isFinal && text.trim().length > 0) {
      if (statusEl) statusEl.textContent = 'Đã nhận diện: ' + text;
      setTimeout(async () => {
        stopVoiceSearch();
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
          searchInput.value = text;
          goHome();
          const grid = document.getElementById('video-grid');
          if (grid) grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--yt-text-muted);">Đang tìm kiếm: ' + escapeHtml(text) + '...</div>';
          const results = await fetchVideos(text);
          renderGrid(results);
        }
      }, 700);
    }
  }

  window.onNativeVoiceResult = function(data) {
    if (data && data.text) {
      handleVoiceSpokenText(data.text, data.isFinal);
    }
  };
  window.onNativeVoiceEvent = function(eventName) {
    if (eventName === 'onStart') {
      if (voiceModal) voiceModal.style.display = 'flex';
      if (statusEl) statusEl.textContent = 'Đang lắng nghe giọng nói tiếng Việt...';
      if (transcriptEl) transcriptEl.textContent = '';
      isListeningVoice = true;
    }
  };
  window.onNativeVoiceError = function(errMsg) {
    if (statusEl) statusEl.textContent = errMsg || 'Không thể nhận diện giọng nói.';
    setTimeout(() => stopVoiceSearch(), 2000);
  };

  function startVoiceSearch() {
    if (isListeningVoice) {
      stopVoiceSearch();
      return;
    }
    if (voiceModal) voiceModal.style.display = 'flex';
    if (statusEl) statusEl.textContent = 'Đang lắng nghe giọng nói tiếng Việt...';
    if (transcriptEl) transcriptEl.textContent = '';
    isListeningVoice = true;

    if (hasMacNativeVoice) {
      try {
        window.webkit.messageHandlers.nativeVoiceSearch.postMessage({ action: 'start' });
        return;
      } catch (e) {
        console.warn('Native voice search error:', e);
      }
    }

    if (recognition) {
      recognition.onstart = () => {
        if (statusEl) statusEl.textContent = 'Đang lắng nghe giọng nói tiếng Việt...';
      };
      recognition.onresult = (e) => {
        const text = Array.from(e.results).map(r => r[0].transcript).join('');
        const isFinal = e.results[0] && e.results[0].isFinal;
        handleVoiceSpokenText(text, isFinal);
      };
      recognition.onerror = (e) => {
        if (statusEl) statusEl.textContent = 'Không nhận diện được giọng nói. Vui lòng thử lại gần micro!';
        setTimeout(() => stopVoiceSearch(), 1800);
      };
      try {
        recognition.start();
      } catch (err) {
        try { recognition.stop(); recognition.start(); } catch (e) {}
      }
    } else {
      if (statusEl) {
        statusEl.innerHTML = 'Nói vào micro hoặc nhập từ khóa để tìm kiếm:';
      }
      if (transcriptEl) {
        transcriptEl.innerHTML = `
          <input type="text" id="voice-fallback-input" placeholder="Nói hoặc gõ bài hát muốn tìm..." style="width: 90%; max-width: 380px; padding: 12px 18px; border-radius: 24px; border: 1.5px solid #ffb300; background: #1a1a24; color: #fff; font-size: 15px; outline: none; margin-top: 10px; text-align: center;">
          <div style="margin-top: 14px; display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;">
            <button class="action-pill-btn" onclick="document.getElementById('voice-fallback-input').value='Karaoke Bolero Trữ Tình';">Karaoke Bolero</button>
            <button class="action-pill-btn" onclick="document.getElementById('voice-fallback-input').value='Nhạc Trẻ Remix 2026';">Nhạc Trẻ Remix</button>
            <button class="action-pill-btn" onclick="document.getElementById('voice-fallback-input').value='Sơn Tùng M-TP';">Sơn Tùng M-TP</button>
          </div>
        `;
        const fbInput = document.getElementById('voice-fallback-input');
        if (fbInput) {
          fbInput.focus();
          fbInput.onkeydown = (e) => {
            if (e.key === 'Enter' && fbInput.value.trim()) {
              handleVoiceSpokenText(fbInput.value.trim(), true);
            }
          };
        }
      }
    }
  }

  function stopVoiceSearch() {
    isListeningVoice = false;
    if (voiceModal) voiceModal.style.display = 'none';
    if (hasMacNativeVoice) {
      try { window.webkit.messageHandlers.nativeVoiceSearch.postMessage({ action: 'stop' }); } catch (e) {}
    }
    if (recognition) {
      try { recognition.stop(); } catch (e) {}
    }
  }

  if (btn1) btn1.onclick = startVoiceSearch;
  if (btn2) btn2.onclick = startVoiceSearch;
  if (cancelBtn) cancelBtn.onclick = stopVoiceSearch;

  // 7. Sleep Timer
  let sleepTimerId = null;
  let sleepRemainingSec = 0;

  function setSleepTimer(minutes) {
    if (sleepTimerId) clearInterval(sleepTimerId);
    const badge = document.getElementById('timer-badge');
    if (minutes <= 0) {
      if (badge) badge.style.display = 'none';
      alert('Đã tắt hẹn giờ.');
      return;
    }
    sleepRemainingSec = minutes * 60;
    if (badge) {
      badge.textContent = `${minutes}m`;
      badge.style.display = 'block';
    }
    sleepTimerId = setInterval(() => {
      sleepRemainingSec--;
      if (sleepRemainingSec <= 0) {
        clearInterval(sleepTimerId);
        if (badge) badge.style.display = 'none';
        if (ytPlayer && ytPlayer.pauseVideo) {
          ytPlayer.pauseVideo();
        }
        const iframe = document.getElementById('yt-embed');
        if (iframe) iframe.src = '';
        alert('Đã đến giờ hẹn tắt. Smart Tube đã tạm dừng phát video.');
      } else {
        const m = Math.ceil(sleepRemainingSec / 60);
        if (badge) badge.textContent = `${m}m`;
      }
    }, 1000);
    alert(`Đã cài đặt hẹn giờ tắt sau ${minutes} phút.`);
  }

  const sleepTimerBtn = document.getElementById('sleep-timer-btn');
  const timerModal = document.getElementById('timer-modal-backdrop');
  const closeTimerBtn = document.getElementById('close-timer-btn');

  if (sleepTimerBtn && timerModal) {
    sleepTimerBtn.onclick = () => { timerModal.style.display = 'flex'; };
  }
  if (closeTimerBtn && timerModal) {
    closeTimerBtn.onclick = () => { timerModal.style.display = 'none'; };
  }
  if (timerModal) {
    timerModal.onclick = (e) => {
      if (e.target === timerModal) timerModal.style.display = 'none';
    };
  }

  document.querySelectorAll('.timer-opt-btn').forEach(btn => {
    btn.onclick = () => {
      const mins = parseInt(btn.dataset.minutes, 10);
      setSleepTimer(mins);
      if (timerModal) timerModal.style.display = 'none';
    };
  });

  // 8. Player Controls: Next / Prev, Fullscreen, Queue, Favorite
  const btnNext = document.getElementById('btn-watch-next');
  const btnPrev = document.getElementById('btn-watch-prev');
  const ctrlNext = document.getElementById('ctrl-next-btn');
  const ctrlPrev = document.getElementById('ctrl-prev-btn');
  const ctrlPlayPause = document.getElementById('ctrl-playpause-btn');
  const ctrlFullscreen = document.getElementById('ctrl-fullscreen-btn');
  const btnWatchCast = document.getElementById('btn-watch-cast');
  const btnWatchQueue = document.getElementById('btn-watch-queue');
  const btnWatchFav = document.getElementById('btn-watch-fav');

  if (btnNext) btnNext.onclick = playNextSong;
  if (ctrlNext) ctrlNext.onclick = playNextSong;
  if (btnPrev) btnPrev.onclick = playPrevSong;
  if (ctrlPrev) ctrlPrev.onclick = playPrevSong;

  if (ctrlPlayPause) {
    let isPlaying = true;
    ctrlPlayPause.onclick = () => {
      if (ytPlayer) {
        if (isPlaying && ytPlayer.pauseVideo) {
          ytPlayer.pauseVideo();
          isPlaying = false;
        } else if (ytPlayer.playVideo) {
          ytPlayer.playVideo();
          isPlaying = true;
        }
      }
    };
  }

  // Top-Left Video Watermark Logo (Shows 30s on zoom/fullscreen/resize unless disabled)
  let showVideoLogoPref = localStorage.getItem('smarttube_show_video_logo') !== 'false';
  let videoLogoTimer = null;

  function triggerVideoLogo(durationSec = 30) {
    if (!showVideoLogoPref) return;
    const logoEl = document.getElementById('player-video-logo');
    if (!logoEl) return;
    logoEl.style.display = 'flex';
    void logoEl.offsetWidth;
    logoEl.classList.add('visible');

    if (videoLogoTimer) clearTimeout(videoLogoTimer);
    videoLogoTimer = setTimeout(() => {
      logoEl.classList.remove('visible');
      setTimeout(() => {
        if (!logoEl.classList.contains('visible')) {
          logoEl.style.display = 'none';
        }
      }, 500);
    }, durationSec * 1000);
  }
  window.triggerVideoLogo = triggerVideoLogo;

  document.addEventListener('fullscreenchange', () => triggerVideoLogo(30));
  document.addEventListener('webkitfullscreenchange', () => triggerVideoLogo(30));

  const videoLogoCheck = document.getElementById('video-logo-checkbox');
  if (videoLogoCheck) {
    videoLogoCheck.checked = showVideoLogoPref;
    videoLogoCheck.onchange = (e) => {
      showVideoLogoPref = e.target.checked;
      localStorage.setItem('smarttube_show_video_logo', showVideoLogoPref);
      if (!showVideoLogoPref) {
        const logoEl = document.getElementById('player-video-logo');
        if (logoEl) {
          logoEl.classList.remove('visible');
          logoEl.style.display = 'none';
        }
      } else {
        triggerVideoLogo(30);
      }
    };
  }

  if (ctrlFullscreen) {
    ctrlFullscreen.onclick = () => {
      const el = document.getElementById('player-wrapper');
      if (!document.fullscreenElement) {
        if (el.requestFullscreen) el.requestFullscreen();
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
      }
      triggerVideoLogo(30);
    };
  }

  // Auto-hide & Show Recording Controls & Player Menu on User Interaction & Fullscreen
  let playerActivityTimer = null;
  const playerWrapper = document.getElementById('player-wrapper');

  function notifyPlayerActivity() {
    if (!playerWrapper) return;
    playerWrapper.classList.add('user-active');
    if (playerActivityTimer) clearTimeout(playerActivityTimer);
    playerActivityTimer = setTimeout(() => {
      playerWrapper.classList.remove('user-active');
    }, 2500);
  }

  function handleFullscreenState() {
    if (!playerWrapper) return;
    const isFS = !!(document.fullscreenElement || document.webkitFullscreenElement);
    playerWrapper.classList.toggle('fullscreen', isFS);
    notifyPlayerActivity();
    if (window.triggerVideoLogo) window.triggerVideoLogo(30);
  }

  document.addEventListener('fullscreenchange', handleFullscreenState);
  document.addEventListener('webkitfullscreenchange', handleFullscreenState);

  if (playerWrapper) {
    playerWrapper.addEventListener('mousemove', notifyPlayerActivity);
    playerWrapper.addEventListener('touchstart', notifyPlayerActivity, { passive: true });
    playerWrapper.addEventListener('pointermove', notifyPlayerActivity);
    playerWrapper.addEventListener('click', notifyPlayerActivity);
  }

  // Saved Karaoke Recordings Manager
  function getSavedRecordings() {
    try {
      const json = localStorage.getItem('smarttube_karaoke_recordings');
      return json ? JSON.parse(json) : [];
    } catch (e) {
      return [];
    }
  }

  function saveRecordingItem(item) {
    try {
      const list = getSavedRecordings();
      list.unshift(item);
      const trimmed = list.slice(0, 20); // Keep 20 recent recordings
      localStorage.setItem('smarttube_karaoke_recordings', JSON.stringify(trimmed));
      updateRecBadge();
    } catch (e) {
      console.warn('Save recording note:', e);
    }
  }

  function deleteRecordingItem(id) {
    try {
      let list = getSavedRecordings();
      list = list.filter(x => x.id !== id);
      localStorage.setItem('smarttube_karaoke_recordings', JSON.stringify(list));
      updateRecBadge();
      renderRecordingsList();
      const recentBar = document.getElementById('recent-rec-bar');
      if (recentBar && recentBar.dataset.recId === id) {
        recentBar.style.display = 'none';
        const audio = document.getElementById('recent-rec-audio');
        if (audio) { audio.pause(); audio.src = ''; }
      }
    } catch (e) {}
  }

  function updateRecBadge() {
    const badge = document.getElementById('rec-list-badge');
    if (!badge) return;
    const list = getSavedRecordings();
    if (list.length > 0) {
      badge.textContent = list.length;
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
  }

  function showRecentRecordingBar(item) {
    const bar = document.getElementById('recent-rec-bar');
    const titleEl = document.getElementById('recent-rec-title');
    const subEl = document.getElementById('recent-rec-sub');
    const playBtn = document.getElementById('recent-rec-play-btn');
    const playIcon = document.getElementById('recent-rec-play-icon');
    const playText = document.getElementById('recent-rec-play-text');
    const dlBtn = document.getElementById('recent-rec-dl-btn');
    const closeBtn = document.getElementById('recent-rec-close-btn');
    const openBtn = document.getElementById('recent-rec-open-btn');
    const audio = document.getElementById('recent-rec-audio');

    if (!bar || !audio) return;

    bar.dataset.recId = item.id;
    if (titleEl) titleEl.textContent = `🎙️ ${item.title}`;
    if (subEl) subEl.textContent = `${item.date} • Thời lượng: ${item.durationStr}`;
    bar.style.display = 'flex';

    audio.src = item.dataUrl;
    audio.onended = () => {
      if (playIcon) playIcon.textContent = '▶';
      if (playText) playText.textContent = 'Nghe Lại';
    };

    if (playBtn) {
      playBtn.onclick = () => {
        if (audio.paused) {
          audio.play().catch(e => console.warn('Audio play error:', e));
          if (playIcon) playIcon.textContent = '❚❚';
          if (playText) playText.textContent = 'Tạm Dừng';
        } else {
          audio.pause();
          if (playIcon) playIcon.textContent = '▶';
          if (playText) playText.textContent = 'Nghe Lại';
        }
      };
    }

    if (dlBtn) {
      dlBtn.onclick = () => {
        const a = document.createElement('a');
        a.href = item.dataUrl;
        a.download = item.fileName || `SmartTube_Recording_${Date.now()}.m4a`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => document.body.removeChild(a), 500);
      };
    }

    if (closeBtn) {
      closeBtn.onclick = () => {
        audio.pause();
        bar.style.display = 'none';
      };
    }

    if (openBtn) {
      openBtn.onclick = () => openRecordingsModal();
    }
  }

  // Recordings Modal List Renderer
  let modalAudioPlayer = new Audio();
  let currentlyPlayingId = null;

  function renderRecordingsList() {
    const listEl = document.getElementById('recordings-list');
    const emptyEl = document.getElementById('recordings-empty');
    if (!listEl) return;

    const list = getSavedRecordings();
    if (list.length === 0) {
      listEl.innerHTML = '';
      if (emptyEl) emptyEl.style.display = 'block';
      return;
    }

    if (emptyEl) emptyEl.style.display = 'none';
    listEl.innerHTML = '';

    list.forEach(item => {
      const row = document.createElement('div');
      row.className = 'recording-item' + (currentlyPlayingId === item.id ? ' playing' : '');
      row.innerHTML = `
        <div class="rec-item-meta">
          <div class="rec-item-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</div>
          <div class="rec-item-sub">
            <span>📅 ${item.date}</span>
            <span class="rec-item-dur">⏱️ ${item.durationStr}</span>
          </div>
        </div>
        <div class="rec-item-actions">
          <button class="rec-item-btn rec-item-play-btn" id="play-${item.id}" title="Nghe đoạn thu này">
            ${currentlyPlayingId === item.id && !modalAudioPlayer.paused ? '❚❚' : '▶'}
          </button>
          <button class="rec-item-btn rec-item-dl-btn" id="dl-${item.id}" title="Tải về máy">⬇</button>
          <button class="rec-item-btn rec-item-del-btn" id="del-${item.id}" title="Xóa bản thu này">✕</button>
        </div>
      `;

      // Play handler
      const pBtn = row.querySelector(`#play-${item.id}`);
      if (pBtn) {
        pBtn.onclick = () => {
          if (currentlyPlayingId === item.id && !modalAudioPlayer.paused) {
            modalAudioPlayer.pause();
            pBtn.textContent = '▶';
          } else {
            modalAudioPlayer.src = item.dataUrl;
            modalAudioPlayer.play().catch(e => console.warn('Modal audio play note:', e));
            currentlyPlayingId = item.id;
            renderRecordingsList();
          }
        };
      }

      // Download handler
      const dBtn = row.querySelector(`#dl-${item.id}`);
      if (dBtn) {
        dBtn.onclick = () => {
          const a = document.createElement('a');
          a.href = item.dataUrl;
          a.download = item.fileName || `SmartTube_${Date.now()}.m4a`;
          document.body.appendChild(a);
          a.click();
          setTimeout(() => document.body.removeChild(a), 500);
        };
      }

      // Delete handler
      const delBtn = row.querySelector(`#del-${item.id}`);
      if (delBtn) {
        delBtn.onclick = () => {
          if (confirm(`Bạn có chắc muốn xóa bản thu "${item.title}"?`)) {
            if (currentlyPlayingId === item.id) {
              modalAudioPlayer.pause();
              currentlyPlayingId = null;
            }
            deleteRecordingItem(item.id);
          }
        };
      }

      listEl.appendChild(row);
    });
  }

  modalAudioPlayer.onended = () => {
    currentlyPlayingId = null;
    renderRecordingsList();
  };

  function openRecordingsModal() {
    const modal = document.getElementById('recordings-modal-backdrop');
    if (!modal) return;
    renderRecordingsList();
    modal.style.display = 'flex';
  }

  const closeRecBtn = document.getElementById('close-recordings-btn');
  if (closeRecBtn) {
    closeRecBtn.onclick = () => {
      const modal = document.getElementById('recordings-modal-backdrop');
      if (modal) modal.style.display = 'none';
      modalAudioPlayer.pause();
      currentlyPlayingId = null;
    };
  }

  const playerRecListBtn = document.getElementById('player-rec-list-btn');
  if (playerRecListBtn) {
    playerRecListBtn.onclick = openRecordingsModal;
  }
  updateRecBadge();

  // On-screen Karaoke Recording (Microphone Audio Recording with Persistent Storage & Playback)
  let videoMediaRecorder = null;
  let videoAudioChunks = [];
  let videoRecInterval = null;
  let videoRecSeconds = 0;

  const playerRecBtn = document.getElementById('player-rec-btn');
  const playerRecLabel = document.getElementById('player-rec-label');

  if (playerRecBtn) {
    playerRecBtn.onclick = async () => {
      if (videoMediaRecorder && videoMediaRecorder.state === 'recording') {
        videoMediaRecorder.stop();
        playerRecBtn.classList.remove('recording');
        if (playerRecGroup) playerRecGroup.classList.remove('keep-visible');
        if (videoRecInterval) clearInterval(videoRecInterval);
        if (playerRecLabel) playerRecLabel.textContent = 'Thu Âm';
      } else {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          videoAudioChunks = [];

          let mime = 'audio/webm;codecs=opus';
          if (!window.MediaRecorder || !MediaRecorder.isTypeSupported(mime)) {
            if (window.MediaRecorder && MediaRecorder.isTypeSupported('audio/mp4')) mime = 'audio/mp4';
            else if (window.MediaRecorder && MediaRecorder.isTypeSupported('audio/webm')) mime = 'audio/webm';
            else mime = '';
          }

          videoMediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);

          videoMediaRecorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) videoAudioChunks.push(e.data);
          };

          videoMediaRecorder.onstop = () => {
            const actualMime = mime || 'audio/webm';
            const blob = new Blob(videoAudioChunks, { type: actualMime });
            const title = (currentVideoData && currentVideoData.title) ? currentVideoData.title : 'Karaoke';
            const clean = title.replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1EA0-\u1EF9]/g, '_').substring(0, 32);
            const ext = actualMime.includes('mp4') ? 'm4a' : 'webm';
            const fileName = `SmartTube_${clean}_${Date.now()}.${ext}`;

            // Read Blob as Base64 Data URL so it is permanent and cannot be revoked!
            const reader = new FileReader();
            reader.onloadend = () => {
              const dataUrl = reader.result;
              const durationStr = formatDuration(videoRecSeconds);
              const item = {
                id: 'rec_' + Date.now(),
                title: title,
                fileName: fileName,
                date: new Date().toLocaleString('vi-VN'),
                duration: videoRecSeconds,
                durationStr: durationStr,
                dataUrl: dataUrl,
                mimeType: actualMime
              };
              saveRecordingItem(item);
              showRecentRecordingBar(item);
            };
            reader.readAsDataURL(blob);

            stream.getTracks().forEach(t => t.stop());
          };

          videoMediaRecorder.start();
          playerRecBtn.classList.add('recording');
          if (playerRecGroup) playerRecGroup.classList.add('keep-visible');
          videoRecSeconds = 0;
          if (playerRecLabel) playerRecLabel.textContent = '● REC 00:00';
          if (videoRecInterval) clearInterval(videoRecInterval);
          videoRecInterval = setInterval(() => {
            videoRecSeconds++;
            const m = String(Math.floor(videoRecSeconds / 60)).padStart(2, '0');
            const s = String(videoRecSeconds % 60).padStart(2, '0');
            if (playerRecLabel) playerRecLabel.textContent = `● REC ${m}:${s}`;
          }, 1000);

        } catch (err) {
          console.error('Mic access error:', err);
          alert('Không thể truy cập Micro!\nVui lòng cho phép quyền truy cập Micro trong cài đặt hệ thống để thu âm giọng hát karaoke.');
        }
      }
    };
  }

  if (btnWatchCast) {
    btnWatchCast.onclick = () => {
      if (currentVideoData) castVideoToTv(currentVideoData);
    };
  }

  const btnWatchPriority = document.getElementById('btn-watch-priority');
  if (btnWatchPriority) {
    btnWatchPriority.onclick = () => {
      if (currentVideoData) {
        addToQueue(currentVideoData, true);
      }
    };
  }

  if (btnWatchQueue) {
    btnWatchQueue.onclick = () => {
      if (currentVideoData) {
        addToQueue(currentVideoData, false);
      }
    };
  }

  if (btnWatchFav) {
    btnWatchFav.onclick = () => {
      if (!currentVideoData) return;
      let favs = JSON.parse(localStorage.getItem('smarttube_favs') || '[]');
      const exists = favs.some(f => f.id === currentVideoData.id);
      if (exists) {
        favs = favs.filter(f => f.id !== currentVideoData.id);
        btnWatchFav.style.color = '';
        showToast('Đã xóa khỏi yêu thích', 'fav');
      } else {
        favs.unshift(currentVideoData);
        btnWatchFav.style.color = '#ff3b30';
        showToast('❤️ Đã thêm vào bài hát yêu thích: ' + currentVideoData.title, 'fav');
      }
      localStorage.setItem('smarttube_favs', JSON.stringify(favs));
    };
  }

  // ==========================================
  // SONG ACTION MODAL (HÁT NGAY, ƯU TIÊN, BÀI HÁT CHỜ, LÊN TV...)
  // ==========================================
  let selectedSongForModal = null;
  const songModal = document.getElementById('song-action-modal');
  const songSheetThumb = document.getElementById('song-sheet-thumb');
  const songSheetTitle = document.getElementById('song-sheet-title');
  const songSheetChannel = document.getElementById('song-sheet-channel');
  const closeSongSheetBtn = document.getElementById('close-song-sheet-btn');

  function openSongActionModal(video) {
    if (!video || !songModal) return;
    selectedSongForModal = video;
    if (songSheetThumb) {
      songSheetThumb.src = video.thumbnail || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
    }
    if (songSheetTitle) songSheetTitle.textContent = video.title;
    if (songSheetChannel) songSheetChannel.textContent = video.uploaderName || video.channel || 'Smart Tube';

    const optFavText = document.getElementById('opt-song-fav-text');
    if (optFavText) {
      const favs = JSON.parse(localStorage.getItem('smarttube_favs') || '[]');
      const isFav = favs.some(f => f.id === video.id);
      optFavText.textContent = isFav ? 'Bỏ thích video' : 'Thêm Vào Yêu Thích';
    }

    const tvPlayBtn = document.getElementById('opt-song-tv-play');
    const tvPriorityBtn = document.getElementById('opt-song-tv-priority');
    const tvQueueBtn = document.getElementById('opt-song-tv-queue');
    const hasTv = isTvConnected && pairedTvIp;
    [tvPlayBtn, tvPriorityBtn, tvQueueBtn].forEach(b => {
      if (b) b.style.opacity = hasTv ? '1' : '0.6';
    });

    songModal.style.display = 'flex';
  }
  window.openSongActionModal = openSongActionModal;

  if (closeSongSheetBtn && songModal) {
    closeSongSheetBtn.onclick = () => { songModal.style.display = 'none'; };
  }
  if (songModal) {
    songModal.onclick = (e) => {
      if (e.target === songModal) songModal.style.display = 'none';
    };
  }

  const optPlay = document.getElementById('opt-song-play');
  const optPriority = document.getElementById('opt-song-priority');
  const optQueue = document.getElementById('opt-song-queue');
  const optTvPlay = document.getElementById('opt-song-tv-play');
  const optTvPriority = document.getElementById('opt-song-tv-priority');
  const optTvQueue = document.getElementById('opt-song-tv-queue');
  const optFav = document.getElementById('opt-song-fav');

  if (optPlay) {
    optPlay.onclick = () => {
      if (selectedSongForModal) {
        if (songModal) songModal.style.display = 'none';
        openWatchView(selectedSongForModal);
      }
    };
  }
  if (optPriority) {
    optPriority.onclick = () => {
      if (selectedSongForModal) {
        if (songModal) songModal.style.display = 'none';
        addToQueue(selectedSongForModal, true);
      }
    };
  }
  if (optQueue) {
    optQueue.onclick = () => {
      if (selectedSongForModal) {
        if (songModal) songModal.style.display = 'none';
        addToQueue(selectedSongForModal, false);
      }
    };
  }
  if (optTvPlay) {
    optTvPlay.onclick = () => {
      if (selectedSongForModal) {
        if (songModal) songModal.style.display = 'none';
        castVideoToTv(selectedSongForModal);
      }
    };
  }
  if (optTvPriority) {
    optTvPriority.onclick = () => {
      if (selectedSongForModal) {
        if (songModal) songModal.style.display = 'none';
        if (isTvConnected && pairedTvIp) {
          sendTvCommand('PLAY_NEXT', {
            videoId: selectedSongForModal.id,
            id: selectedSongForModal.id,
            title: selectedSongForModal.title,
            channel: selectedSongForModal.uploaderName || selectedSongForModal.channel || '',
            thumbnailUrl: selectedSongForModal.thumbnail || ''
          });
          showToast(`⭐ Đã ưu tiên phát tiếp trên TV (${pairedTvIp}): ${selectedSongForModal.title}`, 'tv');
        } else {
          showToast('Chưa kết nối Smart TV. Vui lòng bấm Ghép TV ở thanh tiêu đề!', 'tv');
          const tvModal = document.getElementById('tv-modal-backdrop');
          if (tvModal) tvModal.style.display = 'flex';
          const pairTab = document.getElementById('tab-tv-pair');
          if (pairTab) pairTab.click();
        }
      }
    };
  }
  if (optTvQueue) {
    optTvQueue.onclick = () => {
      if (selectedSongForModal) {
        if (songModal) songModal.style.display = 'none';
        if (isTvConnected && pairedTvIp) {
          sendTvCommand('ADD_QUEUE', {
            videoId: selectedSongForModal.id,
            id: selectedSongForModal.id,
            title: selectedSongForModal.title,
            channel: selectedSongForModal.uploaderName || selectedSongForModal.channel || '',
            thumbnailUrl: selectedSongForModal.thumbnail || ''
          });
          showToast(`⏳ Đã thêm vào hàng đợi TV (${pairedTvIp}): ${selectedSongForModal.title}`, 'tv');
        } else {
          showToast('Chưa kết nối Smart TV. Vui lòng bấm Ghép TV ở thanh tiêu đề!', 'tv');
          const tvModal = document.getElementById('tv-modal-backdrop');
          if (tvModal) tvModal.style.display = 'flex';
          const pairTab = document.getElementById('tab-tv-pair');
          if (pairTab) pairTab.click();
        }
      }
    };
  }
  if (optFav) {
    optFav.onclick = () => {
      if (!selectedSongForModal) return;
      let favs = JSON.parse(localStorage.getItem('smarttube_favs') || '[]');
      const exists = favs.some(f => f.id === selectedSongForModal.id);
      if (exists) {
        favs = favs.filter(f => f.id !== selectedSongForModal.id);
        showToast('Đã xóa khỏi yêu thích', 'fav');
      } else {
        favs.unshift(selectedSongForModal);
        showToast('❤️ Đã thêm vào Yêu Thích: ' + selectedSongForModal.title, 'fav');
      }
      localStorage.setItem('smarttube_favs', JSON.stringify(favs));
      if (songModal) songModal.style.display = 'none';
      renderLibrarySections();
    };
  }

  // 9. Menu Item triggers
  const openTvFromMenu = document.getElementById('open-tv-from-menu');
  const openTimerFromMenu = document.getElementById('open-timer-from-menu');
  if (openTvFromMenu && tvModalBackdrop && optionsBackdrop) {
    openTvFromMenu.onclick = () => {
      optionsBackdrop.style.display = 'none';
      tvModalBackdrop.style.display = 'flex';
      updateTvStatusUI();
    };
  }
  if (openTimerFromMenu && timerModal && optionsBackdrop) {
    openTimerFromMenu.onclick = () => {
      optionsBackdrop.style.display = 'none';
      timerModal.style.display = 'flex';
    };
  }

  // ==========================================
  // 10. TRIBUTE MARQUEE BANNER & AI WISHES (10 PHÚT 1 LẦN)
  // ==========================================
  const AI_WISHES = [
    "Chúc quý khán giả những giây phút thưởng thức âm nhạc ngọt ngào và hát karaoke thật thăng hoa! 🌟🎶",
    "Âm nhạc kết nối muôn trái tim - Kính chúc bạn và gia đình vạn sự an khang, tràn ngập niềm vui và hạnh phúc! 💖🎉",
    "Hát hết mình, vui hết cỡ - Chúc các danh ca Smart Tube luôn tươi trẻ, tràn đầy năng lượng và yêu đời! 🎙️🔥",
    "Từng nốt nhạc là một nụ cười - Chúc bạn có những phút giây thư giãn tuyệt vời nhất cùng Smart Tube! 🎵🌈",
    "Smart Tube đồng hành cùng đam mê ca hát của bạn mọi lúc mọi nơi - Chúc bạn luôn rạng rỡ và may mắn! 📺✨",
    "Giai điệu ngọt ngào lan tỏa muôn phương - Kính chúc quý khán giả một ngày tràn đầy năng lượng tích cực! 🎤💫",
    "Bật Smart Tube, bật trọn niềm vui - Chúc bạn và người thân luôn dồi dào sức khỏe, an khang và thành công! ⭐🌸"
  ];

  let currentWishIdx = 0;
  let tributeTimer = null;
  let tributeDismissTimeout = null;
  let cornerBadgeTimeout = null;

  function isTributeEnabled() {
    const val = localStorage.getItem('smarttube_tribute_enabled');
    return val === null ? true : val === 'true';
  }

  function setTributeEnabled(enabled) {
    localStorage.setItem('smarttube_tribute_enabled', enabled ? 'true' : 'false');
    const chk = document.getElementById('tribute-banner-checkbox');
    if (chk) chk.checked = enabled;
    if (!enabled) {
      hideTributeBanner(false);
      hideSmartTubeCornerBadge();
    }
  }

  function showTributeBanner() {
    if (!isTributeEnabled()) return;
    const banner = document.getElementById('tribute-banner-wrapper');
    const wishEl = document.getElementById('tribute-wish-text');
    if (!banner || !wishEl) return;

    currentWishIdx = (currentWishIdx + 1) % AI_WISHES.length;
    wishEl.textContent = AI_WISHES[currentWishIdx];

    banner.style.display = 'block';
    banner.classList.remove('slide-out');
    banner.classList.add('slide-in');

    if (tributeDismissTimeout) clearTimeout(tributeDismissTimeout);
    tributeDismissTimeout = setTimeout(() => {
      hideTributeBanner(true);
    }, 25000);
  }

  function hideTributeBanner(showCornerBadgeNext = true) {
    const banner = document.getElementById('tribute-banner-wrapper');
    if (!banner) return;
    banner.classList.remove('slide-in');
    banner.classList.add('slide-out');
    setTimeout(() => {
      banner.style.display = 'none';
      // Sau khi dòng chữ chạy xong, hiện hình Smart Tube ở góc phải màn hình khoảng 30s nếu đang bật
      if (showCornerBadgeNext && isTributeEnabled()) {
        showSmartTubeCornerBadge(30000);
      }
    }, 500);
  }

  function showSmartTubeCornerBadge(durationMs = 30000) {
    if (!isTributeEnabled()) return;
    const badge = document.getElementById('smart-tube-corner-badge');
    if (!badge) return;
    badge.style.display = 'block';
    badge.style.opacity = '1';

    if (cornerBadgeTimeout) clearTimeout(cornerBadgeTimeout);
    cornerBadgeTimeout = setTimeout(() => {
      hideSmartTubeCornerBadge();
    }, durationMs);
  }

  function hideSmartTubeCornerBadge() {
    const badge = document.getElementById('smart-tube-corner-badge');
    if (!badge) return;
    badge.style.opacity = '0';
    setTimeout(() => {
      badge.style.display = 'none';
    }, 400);
  }

  const closeCornerBadgeBtn = document.getElementById('close-corner-badge-btn');
  if (closeCornerBadgeBtn) {
    closeCornerBadgeBtn.onclick = (e) => {
      e.stopPropagation();
      hideSmartTubeCornerBadge();
    };
  }

  const cornerBadgeEl = document.getElementById('smart-tube-corner-badge');
  if (cornerBadgeEl && optionsBackdrop) {
    cornerBadgeEl.onclick = () => {
      optionsBackdrop.style.display = 'flex';
    };
  }

  const tributeCloseBtn = document.getElementById('tribute-close-btn');
  if (tributeCloseBtn) tributeCloseBtn.onclick = hideTributeBanner;

  const tributeAuthorBox = document.getElementById('tribute-author-box');
  if (tributeAuthorBox && optionsBackdrop) {
    tributeAuthorBox.onclick = () => {
      optionsBackdrop.style.display = 'flex';
    };
  }

  const tributeCheckbox = document.getElementById('tribute-banner-checkbox');
  const toggleTributeItem = document.getElementById('toggle-tribute-banner-item');
  if (tributeCheckbox) {
    tributeCheckbox.checked = isTributeEnabled();
    tributeCheckbox.onchange = (e) => {
      setTributeEnabled(e.target.checked);
    };
  }
  if (toggleTributeItem && tributeCheckbox) {
    toggleTributeItem.onclick = (e) => {
      if (e.target !== tributeCheckbox) {
        tributeCheckbox.checked = !tributeCheckbox.checked;
        setTributeEnabled(tributeCheckbox.checked);
      }
    };
  }

  // Khởi động vòng lặp: lần đầu xuất hiện sau 8 giây, sau đó đúng mỗi 10 phút một lần
  setTimeout(() => {
    showTributeBanner();
  }, 8000);

  if (tributeTimer) clearInterval(tributeTimer);
  tributeTimer = setInterval(() => {
    showTributeBanner();
  }, 10 * 60 * 1000);

  // ==========================================
  // AUTO-UPDATE SYSTEM (GitHub Releases)
  // ==========================================
  const APP_VERSION = '2.5.6';
  const GITHUB_REPO = 'chimien581/MienTube-Release';

  function parseSemver(v) {
    if (!v) return [0, 0, 0];
    return v.replace(/^v/i, '').split('-')[0].split('.').map(x => parseInt(x, 10) || 0);
  }

  function isNewerVersion(remote, current) {
    const r = parseSemver(remote);
    const c = parseSemver(current);
    for (let i = 0; i < Math.max(r.length, c.length); i++) {
      const a = r[i] || 0;
      const b = c[i] || 0;
      if (a !== b) return a > b;
    }
    return false;
  }

  function detectUserPlatform() {
    const ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) return 'ios';
    if (/Macintosh|Mac OS X/.test(ua) && !('ontouchend' in document)) return 'macos';
    if (/Android/.test(ua)) return 'android';
    return 'web';
  }

  async function checkAppUpdate(manual = false) {
    try {
      if (manual) showToast('🔍 Đang kiểm tra bản cập nhật trên GitHub...');
      const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, {
        headers: { 'Accept': 'application/vnd.github+json' }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const remoteTag = data.tag_name || '';
      const remoteVersion = remoteTag.replace(/^v/i, '');
      const notes = data.body || 'Bản cập nhật tối ưu hóa hiệu năng, giao diện và sửa lỗi.';
      const assets = data.assets || [];

      if (isNewerVersion(remoteVersion, APP_VERSION)) {
        showUpdateDialog(remoteVersion, remoteTag, notes, assets);
      } else if (manual) {
        showUpToDateDialog(APP_VERSION);
      }
    } catch (e) {
      console.warn('Check update error:', e);
      if (manual) showToast('⚠️ Không thể kiểm tra cập nhật. Vui lòng thử lại sau.');
    }
  }

  function showUpToDateDialog(version) {
    const backdrop = document.getElementById('update-modal-backdrop');
    const titleEl = document.getElementById('update-modal-title');
    const badge = document.getElementById('update-new-version-badge');
    const descEl = document.getElementById('update-status-desc');
    const headerEl = document.getElementById('update-changelog-header');
    const changelog = document.getElementById('update-changelog-box');
    const primaryBtn = document.getElementById('update-download-primary-btn');
    const dismissBtn = document.getElementById('update-dismiss-btn');
    const closeBtn = document.getElementById('close-update-btn');

    if (!backdrop) return;

    if (titleEl) titleEl.textContent = '✨ Đây Là Phiên Bản Mới Nhất';
    if (badge) {
      badge.textContent = `v${version} • Mới nhất`;
      badge.style.background = '#00e676';
    }
    if (descEl) {
      descEl.innerHTML = `Bạn đang sử dụng phiên bản Smart Tube VIP <strong style="color: #00f0ff;">v${version}</strong> mới nhất.`;
    }
    if (headerEl) {
      headerEl.textContent = 'Trạng thái ứng dụng:';
      headerEl.style.color = '#00e676';
    }
    if (changelog) {
      changelog.textContent = `🎉 Ứng dụng đã được cập nhật phiên bản mới nhất từ GitHub.\n\n• Phiên bản: v${version}\n• Trạng thái: Đã cập nhật và tối ưu hóa đầy đủ.\n• Không có bản cập nhật mới nào cần tải về.\n\n-> Hệ thống KHÔNG tải xuống vì bạn đang ở phiên bản mới nhất.`;
    }

    // ẨN HOÀN TOÀN nút tải để không tải về
    if (primaryBtn) primaryBtn.style.display = 'none';

    if (dismissBtn) {
      dismissBtn.textContent = 'Đã Hiểu';
      dismissBtn.style.background = '#00f0ff';
      dismissBtn.style.color = '#000';
      dismissBtn.style.fontWeight = '700';
      dismissBtn.style.border = 'none';
    }

    const closeDialog = () => {
      backdrop.style.display = 'none';
      if (primaryBtn) primaryBtn.style.display = 'flex';
      if (dismissBtn) {
        dismissBtn.textContent = 'Để Sau';
        dismissBtn.style.background = 'rgba(255,255,255,0.08)';
        dismissBtn.style.color = '#bbb';
      }
    };

    if (closeBtn) closeBtn.onclick = closeDialog;
    if (dismissBtn) dismissBtn.onclick = closeDialog;
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeDialog();
    };

    backdrop.style.display = 'flex';
  }

  function showUpdateDialog(version, tag, notes, assets) {
    const platform = detectUserPlatform();
    const backdrop = document.getElementById('update-modal-backdrop');
    const titleEl = document.getElementById('update-modal-title');
    const badge = document.getElementById('update-new-version-badge');
    const descEl = document.getElementById('update-status-desc');
    const headerEl = document.getElementById('update-changelog-header');
    const curText = document.getElementById('update-current-version-text');
    const changelog = document.getElementById('update-changelog-box');
    const primaryBtn = document.getElementById('update-download-primary-btn');
    const btnLabel = document.getElementById('update-btn-label');
    const closeBtn = document.getElementById('close-update-btn');
    const dismissBtn = document.getElementById('update-dismiss-btn');

    if (!backdrop) return;

    if (titleEl) titleEl.textContent = '🚀 Bản Cập Nhật Mới';
    if (badge) {
      badge.textContent = `v${version}`;
      badge.style.background = '#ff0055';
    }
    if (descEl) {
      descEl.innerHTML = `Phiên bản hiện tại: <strong style="color: #fff;">v${APP_VERSION}</strong> • Đã có bản mới trên GitHub!`;
    }
    if (headerEl) {
      headerEl.textContent = 'Có gì mới trong bản này:';
      headerEl.style.color = '#00f0ff';
    }
    if (changelog) changelog.textContent = notes;

    let targetUrl = `https://github.com/${GITHUB_REPO}/releases/tag/${tag}`;
    let label = `Tải & Cập Nhật (v${version})`;

    if (platform === 'macos') {
      const dmg = assets.find(a => a.name.endsWith('.dmg'));
      if (dmg) {
        targetUrl = dmg.browser_download_url;
        label = `Tải Bản Cập Nhật macOS (${dmg.name})`;
      }
    } else if (platform === 'ios') {
      const cfg = assets.find(a => a.name.endsWith('.mobileconfig'));
      if (cfg) {
        targetUrl = cfg.browser_download_url;
        label = 'Cài Đặt Cập Nhật 1 Chạm iOS';
      }
    } else if (platform === 'android') {
      const apk = assets.find(a => a.name === 'mbox-smart.apk') || assets.find(a => a.name === 'universal.apk') || assets.find(a => a.name.endsWith('.apk'));
      if (apk) {
        targetUrl = apk.browser_download_url;
        label = `Tải Bản Cập Nhật Android (${apk.name})`;
      }
    }

    if (primaryBtn) {
      primaryBtn.style.display = 'flex';
      primaryBtn.href = targetUrl;
      if (btnLabel) btnLabel.textContent = label;
      primaryBtn.onclick = () => {
        backdrop.style.display = 'none';
      };
    }

    if (dismissBtn) {
      dismissBtn.textContent = 'Để Sau';
      dismissBtn.style.background = 'rgba(255,255,255,0.08)';
      dismissBtn.style.color = '#bbb';
      dismissBtn.style.fontWeight = '600';
    }

    const closeDialog = () => { backdrop.style.display = 'none'; };
    if (closeBtn) closeBtn.onclick = closeDialog;
    if (dismissBtn) dismissBtn.onclick = closeDialog;
    backdrop.onclick = (e) => {
      if (e.target === backdrop) closeDialog();
    };

    backdrop.style.display = 'flex';
  }

  window.checkAppUpdate = checkAppUpdate;

  const checkUpdateItem = document.getElementById('check-app-update-item');
  if (checkUpdateItem) {
    checkUpdateItem.onclick = () => {
      if (optionsBackdrop) optionsBackdrop.style.display = 'none';
      checkAppUpdate(true);
    };
  }

  // Tự động kiểm tra bản cập nhật mới từ GitHub sau khi khởi động 3 giây
  setTimeout(() => {
    checkAppUpdate(false);
  }, 3000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSmartTube);
} else {
  initSmartTube();
}
