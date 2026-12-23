export const resume104 = 'https://pda.104.com.tw/profile/share/jMFJcVSnVDvazfh2iikpYtC0YKmtVBRc';
export const cakeResume = 'https://www.cake.me/eric00259';
export const eatgetherCampaign = 'https://ooopenlab.cc/blog/post/eatgether-mbti-2024';

interface Metric {
  value: string;
  label: string;
}

interface Example {
  title: string;
  description: string;
  cover: string;
  url?: string;
}

export interface CaseEvidence {
  highlight?: string;
  metrics?: Metric[];
  details?: string;
  source?: { label: string; url: string };
  examples?: { title: string; summary: string; items: Example[] };
  clipResults?: Record<string, string>;
  flow?: { title: string; input: string; outcomes: string[]; review?: string };
}

export const evidence: Partial<Record<string, CaseEvidence>> = {
  'dr-tu': {
    highlight: '兩支代表作均破百萬次觀看',
    metrics: [
      { value: '突破 1,000 萬次', label: 'IG 帳號 2026 年累計觀看' },
      { value: '約 2.3 萬', label: '履歷所載 IG 帳號追蹤者' },
    ],
    details: '腳本由杜醫師撰寫。我負責現場導演、拍攝與後製。下方各片的觀看數對應單支作品。',
    source: { label: '數據來源｜104 履歷', url: resume104 },
    clipResults: {
      'https://www.instagram.com/reel/DaPsXSnCByQ/': '155.3 萬次觀看',
      'https://www.instagram.com/reel/DZr-LAgCTGz/': '103.1 萬次觀看',
    },
  },
  wen8: {
    highlight: '問8 衛教選集約 7.9 萬次觀看',
    metrics: [{ value: '約 7.9 萬次', label: '作品集收錄的 8 支衛教影片累計觀看' }],
    source: { label: '數據來源｜104 履歷', url: resume104 },
    examples: {
      title: '寶健 × 問8｜從提案到成片',
      summary: '我直接和客戶討論選題及呈現方式，把觀眾想知道的問題拆成兩支王祚軒醫師衛教影片，再協調腳本審查和拍攝準備。',
      items: [
        { title: '術前評估｜論壇問答', description: '把論壇和門診常見的疑問整理成腳本，先由醫師說明，再接觀眾提問。', cover: 'images/commercial/wen8-4.webp', url: 'https://youtu.be/ZRHhdPOldew' },
        { title: '手術過程開箱｜互動示意', description: '以主持人和醫師的問答帶動節奏，搭配道具，讓觀眾有畫面可以對照。', cover: 'images/commercial/wen8-baojian-demo.webp', url: 'https://youtu.be/pdBq4MLku_o' },
      ],
    },
  },
  'gold-kirin': {
    highlight: 'YouTube 從零起步，三個月約 25 萬次觀看',
    metrics: [
      { value: '約 25 萬次', label: 'YouTube 頻道前三個月觀看' },
      { value: '1,000 位', label: 'YouTube 頻道前三個月累計訂閱者' },
      { value: '破 30 萬次', label: 'TikTok 人物系列帳號一週合計觀看' },
    ],
    details: '以上為團隊的頻道成效。我帶領影像小組，從選題、腳本、拍攝、剪輯做到發布，並經營社群與官網內容。',
    source: { label: '數據來源｜104 履歷', url: resume104 },
  },
  'eatgether-quiz': {
    metrics: [
      { value: '近 20 萬次', label: '活動累計完成填答' },
      { value: '+15%', label: 'App 月活躍用戶，2023 年 12 月較 11 月' },
    ],
    details: '以上是團隊活動成果。我參與團隊製作。在 Eatgether 也負責社群、EDM、SEO 文章及 App 活動，並協助 KOL 邀約。',
    source: { label: '數據來源｜OOOPEN Lab 公開案例', url: eatgetherCampaign },
    examples: {
      title: '活動成品',
      summary: '測驗把 MBTI 結果做成可分享的飲料卡，讓使用者能把結果帶回 App 社群。',
      items: [
        { title: '《Get 你的愛情飲料》活動圖', description: '圖片來源為 OOOPEN Lab 公開案例。', cover: 'images/commercial/eatgether-quiz.webp', url: eatgetherCampaign },
      ],
    },
  },
  'meta-ads': {
    flow: {
      title: '投放策略示意',
      input: '同一個婦科衛教主題，依預期行動分成兩組。',
      outcomes: [
        '內容互動｜用 Reels 帶出衛教問題，追蹤內容互動量和每次互動成本。',
        '粉專成長｜另開導粉活動，以 Meta 歸因的 Facebook 粉專按讚和每次成本衡量。',
      ],
      review: '我與同事共同執行投放，檢視花費與素材成效，再討論後續調整。月報回顧時會把兩組數字分開讀，並記下期間的目標、素材與預算變更，作為下一輪測試的依據。',
    },
  },
  'line-ai': {
    flow: {
      title: 'LINE 客服分流示意',
      input: '使用者在既有 LINE 帳號提問，系統先分類。',
      outcomes: ['一般問題 → 使用核可回覆', '個人醫療問題 → 交由真人接手'],
    },
  },
};
