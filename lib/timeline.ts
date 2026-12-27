export type TimelineEntry = { period: string; title: string; description?: string };

// 新的放最上面。
export const timeline: TimelineEntry[] = [
  {
    period: "2026 起",
    title: "研究所，研究音訊語言模型",
    description: "想知道模型回答音樂問題時，到底有沒有在聽。",
  },
  {
    period: "2026",
    title: "開始把點子做成 app",
    description: "Allcu、好map、C-Lock In 都是這一年的東西。也在伯樂大學堂當雙語組，把整個新生營翻成英文。",
  },
  {
    period: "2024 到 2025",
    title: "課程專題",
    description: "健康地圖、EduAi、超級詞匠。第一次跟一大群人共用一個 repo。",
  },
  {
    period: "2022 到 2026",
    title: "臺灣師範大學資訊工程學系",
    description: "從 Pong 開始學寫網頁，用 C 做了卡坦島，最後用 WebGL 手刻一條 3D 的蛇。",
  },
  {
    period: "2019 到 2022",
    title: "在巴哈姆特發表 Minecraft 地圖",
    description: "還不會寫程式，用指令方塊做了 8 張整人、解謎和密室地圖，有不少實況主玩過。",
  },
];
