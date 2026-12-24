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
  flow?: { title: string; input: string; outcomes: string[] };
  comparison?: {
    period: string;
    series: { metric: string; unit: string; before: number; after: number; trend: string }[];
    context: string;
  };
  tactics?: {
    title: string;
    items: { title: string; destination: string; measurement: string }[];
  };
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
  'pap-reports': {
    tactics: {
      title: '五份季報，哪些步驟能自動化？',
      items: [
        {title:'四份可自動產出',destination:'一份仍需人工確認',measurement:'我選擇獨立的季報網站，只讀取原系統的資料，讓使用者能預覽並下載 Excel。'},
        {title:'用七季歷史資料比對',destination:'七季計算結果均通過核對',measurement:'我在測試站預覽並下載第三季報表，核對調整後的 Excel 與既有報表，資料一致。正式版仍在開發。'},
      ],
    },
  },
  'autocut': {
    tactics: {
      title:'從口播原片到剪映草稿',
      items:[
        {title:'先整理素材',destination:'批次轉寫、校正字幕、整理片段',measurement:'我提供範本與原片，決定沿用剪映。工具先排好可編輯的時間軸，後續再由我調整節奏。'},
        {title:'保留人工精剪',destination:'60 秒短片初剪約省 30–60 分鐘',measurement:'這是我實際製作的估計。交片前仍會核對素材、抽播草稿，並檢查字幕與剪接點。'},
      ],
    },
  },
  'meta-ads': {
    highlight: 'FB 粉專按讚成本降約 74%・IG 個人檔案造訪達原來的 4.3 倍',
    comparison: {
      period: '單一醫師｜2026 年 8 月與 9 月整月比較',
      series: [
        { metric: 'FB 版位每次粉專按讚成本', unit: '元', before: 142, after: 37, trend: '下降約 74%' },
        { metric: 'IG 個人檔案造訪', unit: '次', before: 92, after: 398, trend: '達原來的 4.3 倍' },
      ],
      context: 'FB 單價以 FB 版位花費除以該版位的粉專按讚數，金額四捨五入至元。IG 造訪包含各平台廣告帶來的造訪次數，新增追蹤需另行統計。',
    },
    tactics: {
      title: '9 月 16 日起，同一主題分兩組投放',
      items: [
        { title: 'Reels 互動組', destination: '5,120 次貼文互動', measurement: '觀眾留在影片上互動。我們逐一比較五組素材、十則廣告的表現。互動包含影片觀看、留言和分享等行為。' },
        { title: 'IG 個人檔案導流組', destination: '348 次 IG 個人檔案造訪', measurement: '按鈕導向 IG，廣告也在 FB 曝光。這組造訪中，232 次來自 IG 版位，116 次來自 FB 版位。' },
      ],
    },
    details: '兩組都統計到 9 月 30 日。若下一輪以增加 IG 造訪為目標，我會先測試提高 IG 版位的預算占比，觀察每次造訪成本。當月也調整了題材與預算，單靠前後比較，無法分辨哪項改動影響最大。',
  },
};
