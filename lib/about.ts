// 「關於我」頁的內容，想改分數或加東西都改這裡。

// 分數 1 到 10。note 是點到那一項時顯示的說明。
export const abilities: { title: string; color: string; items: { name: string; score: number; note: string }[] }[] = [
  {
    title: "程式語言",
    color: "#ff6a1a",
    items: [
      { name: "Python", score: 8, note: "訓練模型、影像偵測、麥服都靠它。" },
      { name: "JS / TS", score: 8, note: "這個網站、Haomap、Allcu 和狼人殺都是。" },
      { name: "HTML / CSS", score: 8, note: "從 Pong 一路寫到這個網站。" },
      { name: "SQL", score: 5, note: "Haomap 用它在資料庫裡算最近的飲水機。" },
      { name: "C", score: 6, note: "用它寫完一整套卡坦島。" },
      { name: "Swift", score: 5, note: "C-Lock In 和 George 是用它寫的。" },
    ],
  },
  {
    title: "做東西",
    color: "#ff6a1a",
    items: [
      { name: "網頁", score: 8, note: "做過最多的就是網頁，作品頁大半都是。" },
      { name: "手機 app", score: 7, note: "C-Lock In、George、Haomap 和 Allcu。" },
      { name: "後端", score: 6, note: "Haomap 的審核後台、狼人殺的即時同步。" },
      { name: "3D", score: 5, note: "3D 貪食蛇，還有首頁那個會轉頭的我。" },
      { name: "Minecraft", score: 9, note: "2019 年開始做地圖，指令方塊、資料包和模組都寫。" },
      { name: "介面設計", score: 6, note: "Allcu 一口氣做了 19 個主題。" },
    ],
  },
  {
    title: "研究與表達",
    color: "#ff6a1a",
    items: [
      { name: "模型微調", score: 7, note: "正在研究怎麼讓語言模型聽懂音樂。" },
      { name: "電腦視覺", score: 6, note: "車損、行人重識別、動作偵測都碰過。" },
      { name: "資料視覺化", score: 6, note: "把空污、吸菸和癌症疊在同一張地圖上。" },
      { name: "簡報", score: 9, note: "做過雙語簡報，內容和排版都自己來。" },
      { name: "中英翻譯", score: 9, note: "新生營的手冊、講稿和影片字幕。" },
      { name: "教學", score: 8, note: "一次帶好幾個進度不同的學生。" },
    ],
  },
];

export const certificates = [
  { name: "多益", result: "865 分" },
  { name: "英檢中級", result: "複試通過" },
  { name: "APCS", result: "觀念 4 級、實作 2 級" },
  { name: "MTA", result: "微軟技術認證" },
];
