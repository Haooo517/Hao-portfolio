export type TimelineEntry = {
  period: string;
  title: string;
  description?: string;
  items?: { name: string; text: string; url?: string }[];
};

// 新的放最上面。沒有東西可以點開的作品寫在 items。
export const timeline: TimelineEntry[] = [
  {
    period: "2026 起",
    title: "研究所",
    items: [
      { name: "讓語言模型聽懂音樂", text: "音訊語言模型答對音樂題的時候，不一定真的聽了，有些題目光看選項就猜得到。我在研究怎麼微調，讓它靠耳朵回答。" },
      { name: "空拍與地面的行人重識別", text: "電腦視覺的小組專題。重現 CVPR 2026 的 ViSA 論文，讓模型認出無人機和路邊監視器拍到的是同一個人，再試著往上改。", url: "https://github.com/Haooo517/ViSA_cvfinal" },
    ],
  },
  {
    period: "2026",
    title: "電腦視覺的合作案與實作",
    description: "影像和數據不公開，這裡只寫做了什麼。",
    items: [
      { name: "車體損傷偵測", text: "刮痕長得千奇百怪，照片永遠收不完，所以反過來記住每台車乾淨時的樣子，差太多的地方就標出來。" },
      { name: "多鏡頭人員搜尋", text: "拿一張照片，找出這個人在哪幾支攝影機出現過。我做的是後端服務。" },
      { name: "偷竊動作偵測", text: "用人體姿態追蹤手的位置，在框好的警戒區裡停留太久就發出警示。" },
      { name: "水泥攪拌車偵測", text: "用 YOLOv8 在監視畫面裡找出攪拌車的滾筒。" },
    ],
  },
  {
    period: "2026",
    title: "翻譯與教學",
    items: [
      { name: "伯樂大學堂雙語組", text: "把臺師大的新生營翻成英文，從手冊、講稿、簡報到社群文案和影片字幕。東西太多，還順手做了一個中英對照的稿件編輯器。" },
      { name: "橘子蘋果程式課", text: "每週固定的線上班，一次帶好幾個進度不同的學生。" },
    ],
  },
  {
    period: "2024 到 2025",
    title: "課程專題",
    items: [
      { name: "超級詞匠", text: "給主題和情緒，寫出押韻的中文歌詞、歌名和封面。生成式 AI 課的期末專題。", url: "https://github.com/Haooo517/Generation_AI" },
      { name: "空污、吸菸與癌症地圖", text: "把三份台灣公開資料疊在同一張地圖上看，和同學兩個人一起做。", url: "https://github.com/ryan-huang-1213/dataVisualization" },
      { name: "EduAi", text: "用語言模型幫老師看懂課堂討論的平台。軟體工程課的大型團隊專題，我負責一小部分前端。", url: "https://github.com/NTNU-SoftwareEngineering/EduAi" },
    ],
  },
  {
    period: "2022 到 2026",
    title: "臺灣師範大學資訊工程學系",
    description: "從 Pong 開始學寫網頁，用 C 做了卡坦島，最後用 WebGL 手刻一條 3D 的蛇。",
  },
  {
    period: "高中",
    title: "桌遊社",
    description: "待了整整三年。",
  },
  {
    period: "2019 到 2022",
    title: "在巴哈姆特發表 Minecraft 地圖",
    description: "還不會寫程式，用指令方塊做了 8 張整人、解謎和密室地圖，有不少實況主玩過。",
  },
];
