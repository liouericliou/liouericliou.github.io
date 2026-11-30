import commercial from './commercial.json';
import films from './films.json';

export type Media = { label: string; url: string; cover?: string; vertical?: boolean };
export type Project = {
  slug: string; title: string; category: string; role: string; summary: string;
  cover: string; media: Media[]; year?: number; awards?: string[]; note?: string; more?: string;
};
const systems: Project[] = [
  {slug:'line-ai',title:'瘦瘦針網｜LINE 對話',category:'系統',role:'AI 對話功能開發',summary:'在既有的 LINE 官方帳號加入 AI 對話功能，讓使用者可以直接在 LINE 收到自動回覆。',cover:'',media:[]},
  {slug:'pap-reports',title:'PAP｜藥局報表後台',category:'系統',role:'資料庫串接、後台開發',summary:'串接既有 PrEP PAP 藥單管理系統的資料庫，另行開發獨立後台，處理資料計算、報表產生與寄送。',cover:'',media:[]},
  {slug:'pharmacy-ai',title:'藥局 AI 功能',category:'系統',role:'功能開發中',summary:'以藥局已採用的 POS 與健保申報系統為基礎，從零開發新的 AI 功能。目前仍在開發中。',cover:'',media:[]}
];
export const projects: Project[] = [films[0], ...commercial, ...films.slice(1), ...systems];
export const categories = ['全部','品牌廣告','醫療社群','活動紀錄與幕後','電影','劇本','系統'];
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
export const resume = 'https://pda.104.com.tw/profile/share/iaxtjHSXLBBP3Dg9x7g3Cpydyvsijxl2';
export const bio = '我是劉宇軒，畢業於臺藝大電影學系，做導演、編劇，也做聲音和剪輯。現在在牛蛙擔任影音企劃，拍醫療衛教、品牌廣告與人物短影音。';

export const horizontalPicks = ['wen8', 'medi-clinic'].map(project);
export const portraitPicks = ['uni-journal', 'dr-tu', 'dr-yang', 'dr-chen', 'dr-li'].map(project);
export const groupTitles = ['橫式影片','直式短影音','電影短片','劇本與故事大綱','社群專頁','系統案例'];
export function projectGroup(p: Project) {
  if (p.category === '電影') return '電影短片';
  if (p.category === '劇本') return '劇本與故事大綱';
  if (p.category === '系統') return '系統案例';
  if (p.slug === 'gold-kirin') return '社群專頁';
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
