import commercial from './commercial.json';
import films from './films.json';
export { resume104 as resume, cakeResume } from './evidence';

export type Media = { label: string; url: string; cover?: string; vertical?: boolean };
export type Project = {
  slug: string; title: string; category: string; role: string; summary: string;
  cover: string; media: Media[]; year?: number; awards?: string[]; note?: string; more?: string; related?: string[];
};
const systems: Project[] = [
  {
    slug: 'line-ai',
    title: '瘦瘦針網｜LINE 客服自動化',
    category: '系統',
    role: '規劃 AI 分流規則、手機實測與上線交接',
    summary: '我在既有 LINE 官方帳號加入 AI 分類功能，保留原有服務。AI 只判斷問題類型，系統依規則提供核可回覆、引導閱讀衛教文章，或通知真人接手。',
    cover: 'images/line/reply.png',
    media: [],
  },
  {
    slug: 'pap-reports',
    title: 'PAP｜季報自動化',
    category: '系統',
    role: '技術方案、規格決策與測試站驗收',
    summary: '我負責規劃如何從既有藥單系統產出季報，並確認計算方式與匯出格式。目前在測試站驗收。',
    cover: '',
    media: [],
  },
  {
    slug: 'wen8-seo-geo',
    title: '問8｜官網 SEO／GEO 改版',
    category: '系統',
    role: '規劃審閱醫師欄位、協調審查與分階段上線',
    summary: '從一篇產後漏尿衛教文章開始，我和團隊把讀者常問的問題整理到文末，也讓編輯能在後台維護問答與審閱醫師資料。',
    year: 2026,
    cover: 'images/wen8/article.png',
    media: [],
  },
  {
    slug: 'autocut',
    title: '口播影片｜自動剪輯工作流程',
    category: '系統',
    role: '需求規格、實測與實際交片',
    summary: '提出口播影片的轉寫、字幕校正與片段整理需求。自動產出可用剪映開啟的剪輯草稿，實際用在影片交付流程。',
    cover: '',
    media: [],
  },
  {slug:'pharmacy-ai',title:'藥局 AI 功能',category:'系統',role:'功能開發中',summary:'以藥局已採用的 POS 與健保申報系統為基礎，從零開發新的 AI 功能。目前仍在開發中。',cover:'',media:[]}
];
const campaigns: Project[] = [
  {
    slug: 'meta-ads',
    title: '醫師社群｜Meta 廣告投放',
    category: '活動行銷',
    role: '與同事共同執行投放、追蹤成效',
    summary: '我和同事一起投放兩位醫師的 Meta 廣告。以其中一位醫師的子宮內膜異位症衛教為例，我們把 Reels 互動和 IG 個人檔案導流分成兩組，再按版位檢視花費與成果。',
    cover: '',
    media: [],
  },
  {
    slug: 'eatgether-quiz',
    title: 'Eatgether｜Get 你的愛情飲料',
    category: '活動行銷',
    role: '參與團隊製作',
    summary: '結合 MBTI、飲料卡與 App 社群的心理測驗活動。',
    cover: 'images/commercial/eatgether-quiz.webp',
    year: 2023,
    media: [],
  },
];
export const projects: Project[] = [films[0], ...commercial, ...campaigns, ...films.slice(1), ...systems];
export const categories = ['全部','品牌廣告','醫療社群','生命禮儀','活動行銷','活動紀錄與幕後','電影','劇本','系統'];
export const detail = (p: Project) => '/works/' + p.slug + '/';
export const asset = (path: string) => '/' + path;
export function project(slug: string) {
  const item = projects.find(p => p.slug === slug);
  if (!item) throw new Error('Unknown project ' + slug);
  return item;
}
export function youtubeId(url: string) {
  const u = new URL(url);
  if (u.hostname === 'youtu.be') return u.pathname.slice(1);
  if (/^(www\.|m\.)?youtube\.com$/.test(u.hostname))
    return u.searchParams.get('v') || u.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1];
}
export const bio = '我是劉宇軒，畢業於臺藝大電影學系。我做影音企劃與內容行銷，曾參與社群成長、EDM 和 App 活動。現在在牛蛙負責醫療影音，並與同事合作執行 Meta 廣告投放。';

export const horizontalPicks = ['wen8', 'medi-clinic', 'gold-kirin'].map(project);
export const portraitPicks = ['uni-journal', 'dr-tu', 'dr-yang', 'dr-chen', 'dr-li'].map(project);
export const groupTitles = ['橫式影片','直式短影音','活動行銷','電影短片','劇本與故事大綱','系統案例'];
export function projectGroup(p: Project) {
  if (p.category === '活動行銷') return '活動行銷';
  if (p.category === '電影') return '電影短片';
  if (p.category === '劇本') return '劇本與故事大綱';
  if (p.category === '系統') return '系統案例';
  return p.media[0]?.vertical ? '直式短影音' : '橫式影片';
}
export function platform(url: string) {
  const host = new URL(url).hostname;
  if (host.includes('instagram')) return 'Instagram';
  if (host.includes('facebook')) return 'Facebook';
  if (host.includes('tiktok')) return 'TikTok';
  return 'YouTube';
}
export const originals = [
  ['商業影像作品集','1LeXk7PLHOZ1V-YL5Zcbe8Q41LZ4e06bd3UqMaAZQ3q4'],
  ['電影短片作品集','10mTUMPnKwd7zH69dYeosiPRcmnyx4DqU'],
  ['劇本作品集','1zaUXGzLRpSmceGVNjRc0H5K03Gnz_M1XPmiNMpmQemk']
];
