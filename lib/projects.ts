export type ProjectItem = {
  title: string;
  url: string;
  year: number;
  note?: string;
  videoUrl?: string; // YouTube watch / short / playlist URL，auto-converted to embed
  cover?: string; // optional thumbnail path under /public (16:9 looks best)
};

export type ProjectVideo = {
  title: string;
  url: string; // YouTube watch / playlist URL
  description?: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  description?: string[]; // long-form paragraphs shown below the header on the detail page
  tech: string[];
  github?: string;
  demo?: string;
  year: number;
  items?: ProjectItem[];
  videos?: ProjectVideo[]; // dedicated section showing one or more playlists / videos
  cover?: string; // optional path under /public; falls back to dynamic OG
  coverAspect?: string; // CSS aspect-ratio (e.g. "1250/375"); defaults to "1200/630"
  kind: Kind; // 作品頁的分類
  thumb?: string; // 只給作品列表用的縮圖；沒填就用 cover
  note?: string; // 詳細頁最下面的補充：合作者、未公開的原因、畫面來源等
  gallery?: { src: string; alt: string; width: number; height: number }[];
};

export type Kind = "game" | "app" | "web" | "research" | "language";

export const kinds: { id: Kind; label: string }[] = [
  { id: "app", label: "App 與工具" },
  { id: "game", label: "遊戲與地圖" },
  { id: "web", label: "網頁" },
  { id: "research", label: "AI 與研究" },
  { id: "language", label: "語言與教學" },
];

// 陣列順序就是顯示順序。
export const projects: Project[] = [
  {
    slug: "c-lock-in",
    thumb: "/work/c-lock-thumb.webp",
    kind: "app",
    name: "C-Lock In",
    summary: "把一天排成一圈時鐘的 iPhone app。前一晚決定明天怎麼過，隔天照著走。",
    description: [
      "這個點子是某天睡不著的時候想到的：如果每天都要設定一個「明天的時鐘」，會不會比較有自制力？一整天是一個圓環，排好的時段有自己的顏色，沒排的就是一條細細的綠線，代表自由時間。",
      "時段到了會提醒，做完可以打卡，一週結束能回顧自己到底把時間花在哪。常用的日子可以存成範本，依星期幾自動套用；跨午夜的時段、桌面小工具、動態島倒數和 iPhone 行事曆匯入也都做了。",
      "介面上的開關、分頁、時間選擇器幾乎都是自己畫的，沒有用系統元件。圓環點一下會攤開成一條可以拖拉的時間線，光是這個動畫就來回改了很多次。",
    ],
    tech: ["SwiftUI", "SwiftData", "WidgetKit", "AlarmKit"],
    year: 2026,
    note: "目前是 0.5.0，還沒上架，先裝在自己的手機上試用。上面的時鐘是照 app 重畫的網頁版。",
  },
  {
    slug: "haomap",
    kind: "app",
    name: "好map",
    summary: "找得到飲水機、廁所、垃圾桶、AED 和滅火器的台灣公共設施地圖。",
    description: [
      "在外面想裝水、找廁所、丟垃圾的時候，一般地圖不太幫得上忙。好map 只做這件事：打開就看到附近的公共設施，按「最近」直接告訴你走過去要多久。",
      "資料從 OpenStreetMap 匯入，全台大約 19,500 個點，包含澎湖、金門和馬祖。使用者可以新增地點、補照片，送出後會先進審核後台。",
      "最近距離用 PostGIS 在資料庫裡算，手機上可以加到主畫面當 app 用。",
    ],
    tech: ["React Native", "Expo", "Supabase", "PostGIS", "MapLibre"],
    demo: "https://haomap-mobile.vercel.app",
    cover: "/work/haomap.webp",
    coverAspect: "1211/908",
    year: 2026,
    note: "地圖資料 © OpenStreetMap 貢獻者，底圖由 OpenFreeMap 提供。",
  },
  {
    slug: "allcu",
    kind: "app",
    name: "Allcu",
    summary: "什麼都能算的計算機：35 種工具、19 個主題，還有一隻叫歐古的吉祥物。",
    description: [
      "BMI、房貸、時區、麻將台數、大老二計分、樂透，每次要算都得去找一個新網頁，所以乾脆全部裝進同一個 app。",
      "首頁上方是一塊會講話的 LCD 螢幕，裡面住著歐古。戳它會有反應，換主題它也會跟著換樣子。19 個主題從經典、糖果到像素電玩都有，每一個都跑過對比檢查，確定字看得清楚。",
      "另外藏了幾個小遊戲：速算、手速測試、盲計時、盲測距離，還有一個模仿洗腦廣告的「閘門衝刺」。",
    ],
    tech: ["React Native", "Expo", "TypeScript"],
    github: "https://github.com/Haooo517/calculator-app",
    year: 2026,
    gallery: [
      { src: "/work/allcu-classic-light.webp", alt: "Allcu 經典主題首頁", width: 560, height: 1149 },
      { src: "/work/allcu-classic-light-mahjong.webp", alt: "Allcu 的麻將計分頁", width: 560, height: 1149 },
      { src: "/work/allcu-haooo.webp", alt: "Allcu 的 Haooo 主題", width: 560, height: 1149 },
      { src: "/work/allcu-pixel-arcade.webp", alt: "Allcu 的像素電玩主題", width: 560, height: 1149 },
    ],
  },
  {
    slug: "mc-server-tool",
    kind: "app",
    name: "MC 開服工具",
    summary: "選版本、按開服，朋友就能連進來的 Minecraft 伺服器管理程式。",
    description: [
      "以前跟朋友開服，每換一個版本就要重裝 Java、改一堆設定檔。這個 Windows 程式把整件事變成按鈕：選好版本，它自己下載對應的 Java 和伺服器，套上我習慣的預設值就能開。",
      "舊地圖都收在存檔庫裡，換地圖前會自動備份。模組和資料包可以直接在程式裡搜尋安裝，伺服器開不起來時也會試著告訴你原因。",
      "電腦放在家，人在外面也能用手機遙控開關服，朋友則有一個可以看線上人數和連線方式的頁面。",
    ],
    tech: ["Python", "pywebview", "Fabric", "Modrinth API", "Tailscale"],
    cover: "/work/mc-server-tool.webp",
    coverAspect: "1800/1140",
    year: 2026,
    note: "畫面是程式的真實介面，伺服器和玩家名稱是示範資料。Minecraft 是 Mojang 的商標，這個工具和 Mojang、Microsoft 沒有關係。",
  },
  {
    slug: "check-in",
    thumb: "/work/check-in-thumb.webp",
    kind: "web",
    name: "新生簽到系統",
    summary: "新生報學號就完成簽到，工作人員在後台同步看人數。這裡放的是可以自己玩的版本。",
    description: [
      "給新生活動用的簽到網頁：新生自己輸入學號就完成，工作人員在後台管理，中英文都能切換。",
      "正式版會用到真的名單，所以不放上來。這頁是重新做的展示版，名單全是編的，也不連資料庫，放心亂按。",
    ],
    tech: ["React", "Vite"],
    demo: "/projects/check-in",
    year: 2026,
  },

  {
    slug: "hao-portfolio",
    thumb: "/work/site-thumb.webp",
    kind: "web",
    name: "個人作品集網站",
    summary: "你正在看的這個網站，2026 年底整個重做過。",
    description: [
      "想找一個地方把以前到現在做的東西整理在一起，順便試試看最新版的 Next.js 16 跟 Tailwind v4。整體採 App Router + 純檔案管理，作品列表、時間軸、聯絡方式全都是 TypeScript 檔案，改一行 push 上去就重新部署，不用後台、不用資料庫。",
      "第二版把第一版的黑底光暈全部拿掉，改成大面積的橘色。頭像就是我在 Minecraft 裡的角色，從皮膚檔一格一格搬過來的，你也可以直接在上面改方塊。",
      "整個 repo 設計成「我會持續更新」的形式：新作品只要在 projects.ts 加一筆，就會自動出現在列表跟個別頁。",
    ],
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
    github: "https://github.com/Haooo517/Hao-portfolio",
    year: 2026,
  },
  {
    slug: "one-night-werewolf",
    kind: "game",
    name: "一夜終極狼人 Online",
    summary: "React + Firebase Firestore 寫的線上多人一夜狼人，朋友間直接開房連線玩。",
    description: [
      "起點很單純，朋友散在不同城市，但偶爾還是想湊一起玩一夜終極狼人，所以就動手做了一個。重點放在「開房 → 進場 → 開玩」這條路徑要爽，沒有帳號、沒有大廳、沒有匹配，就是丟連結給朋友、進房間就可以開始。",
      "技術上用 Firebase Firestore 作為唯一的同步後端，房間狀態、玩家動作、夜晚資訊揭露全部靠 Firestore 即時推送。沒寫任何自己的 server，所有遊戲邏輯都在前端跑，靠 Firestore 的 rules 控制資料權限。",
      "實作了狼人、爪牙、守夜人、預言家、強盜、搗蛋鬼、酒鬼、失眠者、獵人、皮匠、化身幽靈等角色，後來又加上 Daybreak 擴充。投票結算、平手規則、特殊勝利條件都有處理。",
    ],
    tech: ["JavaScript", "React", "Firebase", "Firestore"],
    github: "https://github.com/Haooo517/one-night-werewolf-online",
    demo: "https://one-night-werewolves.web.app/",
    cover: "/work/werewolf.webp",
    coverAspect: "1202/915",
    year: 2026,
  },
  {
    slug: "snake-game-3d",
    kind: "game",
    name: "3D 貪食蛇",
    summary: "用 WebGL 從零寫的 3D 貪食蛇，可以在瀏覽器裡直接玩。",
    description: [
      "想練 3D 渲染，但又不想直接跳 three.js，所以選擇用最原始的 WebGL，自己手刻 shader、矩陣變換、光照模型，把整條從頂點到像素的流程走一次。",
      "蛇身是一連串方塊，每一節都自己維護位置與朝向，靠 model matrix 串成連續的軌跡。撞到自己 / 撞牆的判斷也都重做一遍，當作練習資料結構與空間幾何。",
      "鏡頭可以自由旋轉，難度愈高蛇愈長、地圖愈緊湊。雖然規模不大，但「親手把每一步都寫過一次」這件事，比後來用任何引擎都還記得清楚。",
    ],
    tech: ["JavaScript", "WebGL"],
    github: "https://github.com/Haooo517/snake-game-3d",
    demo: "https://haooo517.github.io/snake-game-3d/",
    cover: "/work/snake.webp",
    coverAspect: "1192/890",
    year: 2026,
  },
  {
    slug: "pong-game",
    kind: "game",
    name: "Pong Game",
    summary:
      "剛開始學網頁設計時做的經典乒乓小遊戲，純 HTML / CSS / JS，支援單人對 AI 與雙人本地對戰。",
    description: [
      "剛開始學網頁設計時的第一個小作品。沒有框架、沒有 build 工具、沒有 npm，就純粹三個檔案，index.html、style.css、game.js，然後一個簡單能玩的乒乓遊戲。",
      "Demo 裡保留了兩個版本。「Classic」是當年原汁原味的版本：變數命名隨便、AI 只是上下反彈完全沒在追球、檔案沒分模組，但它能玩，就是它能存在的全部意義。我刻意不去動它，留著當未來回頭看的里程碑。",
      "後來在同個 repo 加了一個「Pro」版：三段 AI 難度（Hard 模式會預判球反彈到自己這邊的位置）、四種隨機掉落道具（加速、變大、縮小、曲球）、粒子拖尾、得分震動、霓虹色調的視覺。算是把當年的自己升級了一輪。",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Haooo517/pong-game",
    demo: "https://haooo517.github.io/pong-game/",
    cover: "/work/pong.webp",
    coverAspect: "926/796",
    year: 2022,
  },
  {
    slug: "catan-online",
    kind: "game",
    name: "Catan Terminal",
    summary:
      "C 寫的單機卡坦島，編譯成 WebAssembly 跑在瀏覽器裡，xterm.js 渲染終端機。",
    description: [
      "原本只是一個比較大的 C 練習：把卡坦島完整實作成可以在終端機裡玩的版本。發展卡、最長路（DFS）、最大騎士團、港口交易、玩家對玩家交易，所有規則一條都沒省略。",
      "完成後覺得只能在自己的電腦跑很可惜，試著用 Emscripten 編成 WebAssembly，搭 xterm.js 把 ANSI escape codes 直接渲染成彩色終端機介面，就變成一個可以在瀏覽器裡直接玩的版本。",
      "整個過程最棘手的點是 C 的同步輸入（getch、fgets）跟瀏覽器的非同步事件迴圈天生衝突。後來用 Emscripten 的 Asyncify 把同步呼叫接成 Promise，C 程式架構幾乎不用改就跑起來了，算是我第一次真正體會到「跨平台編譯」的威力。",
    ],
    tech: ["C", "Emscripten", "WebAssembly", "xterm.js"],
    github: "https://github.com/Haooo517/catan-online",
    demo: "/projects/catan-online",
    cover: "/work/catan.webp",
    coverAspect: "1305/826",
    year: 2023,
  },
  {
    slug: "minecraft-maps",
    kind: "game",
    name: "Minecraft 地圖系列",
    summary:
      "2019–2022 年在巴哈姆特發表的整人、解謎、密室、跑酷地圖，共 8 張作品。",
    description: [
      "在還沒接觸真正的程式之前，我做東西的方式是用 Minecraft 的 command block，把方塊一個一個排起來、條件一格一格寫上去，硬是用「遊戲內建的邏輯系統」拼出整套機關、劇情、計分。某種程度上這是我寫程式的起點。",
      "從 2019 年的「坑爹直直走 Ver.1」開始，一路做了五代坑爹系列、整人手法記事簿、密室逃脫、單線解謎，總共 8 張地圖。每一張的核心問題都不一樣，怎麼讓玩家上鉤、怎麼控制節奏、怎麼讓挫敗感剛好變成笑點、怎麼讓劇情跟機關共存。",
      "其中「整人手法記事簿」曾被收錄進阿神的書裡，「坑爹直直走」系列也累積了不少實況主的痛苦影片。現在回頭看，那段時間沒寫過半行真程式，但對「把東西做給人玩」這件事的感覺，從那時候就成形了。",
    ],
    tech: ["Minecraft", "地圖設計", "指令方塊"],
    year: 2022,
    cover: "/home-page/preview/minecraft.gif",
    coverAspect: "1250/375",
    items: [
      {
        title: "【坑爹直直走 Ver.1】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=172933",
        year: 2019,
        note: "坑爹直直走的問世之作，一起來體驗想要一拳砸爆螢幕的感覺吧！",
        cover: "/project-page/minecraft/walkthrough1.jpg",
      },
      {
        title: "【坑爹直直走 Ver.2】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=173319",
        year: 2019,
        note: "緊接著推出的系列第二彈，似乎隱藏著要給某人的小小驚喜？",
        cover: "/project-page/minecraft/walkthrough2.jpg",
      },
      {
        title: "【坑爹直直走 Ver.3】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=175722",
        year: 2019,
        note: "一場心碎的故事引出的系列第三作，儘管以劇情為主軸，坑爹元素卻依然滿滿！",
        cover: "/project-page/minecraft/walkthrough3.jpg",
      },
      {
        title: "【坑爹直直走 Ver.4】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=178659",
        year: 2019,
        note: "做給某知名實況主的雙人坑爹地圖，不考驗默契也不考驗合作，只考驗你們能忍受多久！",
        cover: "/project-page/minecraft/walkthrough4.jpg",
      },
      {
        title: "【坑爹直直走 Ver.FINAL】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=189336",
        year: 2021,
        note: "結合作者所有坑爹技巧的終極版本，挑戰你的忍受力和反應力！",
        cover: "/project-page/minecraft/walkthrough5.jpg",
      },
      {
        title: "【整人手法記事簿】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=174188",
        year: 2019,
        note: "愚人節特製的整人地圖，裡面收錄了各種不同類型的坑爹手法，只要玩過就不會再被坑了...嗎？",
        cover: "/project-page/minecraft/trollingways.jpg",
      },
      {
        title: "【思想囚牢】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=196775",
        year: 2022,
        note: "仿真密室逃脫，快來挑戰你能在多久以內逃離這裡吧！",
        cover: "/project-page/minecraft/mindprison.jpg",
      },
      {
        title: "【到不了的終點】",
        url: "https://forum.gamer.com.tw/C.php?bsn=18673&snA=183760",
        year: 2020,
        note: "明明終點就近在眼前，到底要怎麼做才能抵達呢？",
        cover: "/project-page/minecraft/unreachable.jpg",
      },
    ],
    videos: [
      {
        title: "【坑爹直直走 Ver.1】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR_3Bum7Aa4ucGkRA9CAR2Ml&si=H2PTX2VcA2W29cNW",
        description:
          "作為第一張坑爹直直走地圖，許多陷阱都尚且不夠成熟，但也因此充滿了各種天馬行空的創意，歡迎來看看這個系列的起點！",
      },
      {
        title: "【坑爹直直走 Ver.2】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR932-JkIBdmqVzYzCQfA2n4&si=Qr0kujP7eUsgwfLV",
        description:
          "第二張地圖除了單純的指令設計，也加入了劇情和材質包的變量，讓整體的體驗更加豐富多元，一起來看看各個實況主的反應吧！",
      },
      {
        title: "【坑爹直直走 Ver.3】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR_TRKEX4pDxSg3p2zN6eSOc&si=gGk4epoXtYjS1-Pf",
        description:
          "第三張地圖融入了我的心碎故事，並將其與坑爹元素結合，創造出一個充滿情感起伏的遊戲體驗，歡迎來看看這個系列中最具故事性的作品！",
      },
      {
        title: "【坑爹直直走 Ver.4】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR8oc6C9CA78_UX46EjU4itL&si=Ilio37mSXozr6JVg",
        description:
          "第四張地圖是為了慶祝某知名實況主突破一百萬訂閱，因而量身打造的雙人坑爹地圖，可以來看看該實況主和他朋友的反應唷！",
      },
      {
        title: "【坑爹直直走 Ver.FINAL】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR9_OcdNnDRwLI4fuDdBuLQs&si=D2enTxUJKqtiO5du",
        description:
          "作為坑爹直直走系列的終極版本，這張地圖結合了我已知的所有坑爹技巧，是我最滿意也最困難的作品，一起來看看各個實況主在痛苦中掙扎吧！",
      },
      {
        title: "【整人手法記事簿】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR_j6jpMTZMNHnnaXn5xEUz2&si=PlKcbmZ7BChkmNjo",
        description:
          "為了慶祝愚人節而製作的整人地圖，不乏各個實況主在四月一號當天被坑的影片，此地圖甚至被收錄進了阿神的書裡，歡迎來看看這個充滿各種坑爹手法的地圖吧！",
      },
      {
        title: "【思想囚牢】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR_K-tcprQ6JEqFrtH62sUvA&si=CnfDC9vrGUVT4x8w",
        description:
          "第一次嘗試製作密室逃脫類型的地圖，裡面有許多仿真的機關設計，一起跟著這些實況主來看看，如果是你有沒有辦法破解每一道謎題吧！",
      },
      {
        title: "【到不了的終點】 播放清單",
        url: "https://youtube.com/playlist?list=PL1ooxyQKbtR8YMx28EEXwSEI5DQZ1-Z_J&si=7ZQyq24HpTysQNMA",
        description:
          "一個簡單輕鬆的小品，明明終點就在眼前，但卻總是無法抵達，歡迎來看看我怎麼在相同的場景設計出各種別出心裁的陷阱吧！",
      },
    ],
  },
  {
    slug: "graduation-card",
    kind: "web",
    name: "畢業卡片",
    summary: "寫給朋友的線上畢業卡，輸入名字和密碼才能拆開自己的信封。",
    description: [
      "畢業的時候想寫卡片給很多人，又想讓每個人拆的時候有點儀式感，就做成了網站。每個人有自己的名字和密碼，打開信封才看得到寫給他的內容。",
      "沒有卡片的人也能玩問答挑戰，或是到簽名牆留個名字。",
    ],
    tech: ["TypeScript", "Next.js"],
    demo: "https://graduation-card-pied.vercel.app",
    cover: "/work/graduation-card.webp",
    coverAspect: "1202/915",
    year: 2026,
  },
  {
    slug: "gsat-paper",
    kind: "web",
    name: "學測命題桌",
    summary: "在網頁上出題，印出來就是學測考卷的樣子。",
    description: [
      "老師用 Word 排模擬考卷很痛苦：題號、選項、混合題的格子都要自己喬。命題桌把版面固定成學測的樣子，出題的人只要填內容。",
      "支援單選、多選、混合題和填空題，邊打邊自動存檔，最後直接列印或存成 PDF。",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    year: 2026,
  },
  {
    slug: "algorithm-drill",
    kind: "web",
    name: "高等演算法填空練習",
    summary: "把定義和證明隨機挖空，練到真的寫得出來。",
    description: [
      "準備高等演算法期末考的時候，發現自己看得懂證明，闔上講義卻寫不出來。所以做了這個練習頁：每次隨機挖掉不同的地方，挖多挖少可以自己調，也能整份攤開來對。",
    ],
    tech: ["HTML", "JavaScript", "KaTeX"],
    year: 2026,
  },
  {
    slug: "variety",
    kind: "game",
    name: "Variety",
    summary: "隔了幾年，用資料包重新開始做的 Minecraft 地圖。",
    description: [
      "以前做地圖靠的是一格一格的指令方塊，現在改用資料包寫，終於可以像寫程式一樣整理邏輯。還在做，做完會放上來給大家玩。",
    ],
    tech: ["Minecraft", "Datapack"],
    year: 2026,
    note: "製作中。",
  },
  {
    slug: "audio-llm",
    kind: "research",
    name: "讓語言模型聽懂音樂",
    summary: "研究怎麼微調音訊語言模型，讓它靠耳朵回答，而不是靠選項猜。",
    description: [
      "現在有些語言模型可以直接吃音訊，你可以放一首歌問它曲風、樂器或情緒。問題是它答對的時候，不一定真的聽了：有些題目光看選項就猜得到。",
      "我在做的是用小規模的微調（LoRA）改善這件事，再用專門設計過干擾選項的音樂理解題庫檢查它有沒有真的進步。",
    ],
    tech: ["PyTorch", "LoRA", "Audio LLM"],
    year: 2026,
    note: "研究還在進行，方法和結果之後再補上。",
  },
  {
    slug: "visa",
    kind: "research",
    name: "空拍與地面的行人重識別",
    summary: "重現 CVPR 2026 的 ViSA 論文，再試著往上改。",
    description: [
      "同一個人從無人機往下拍，和從路邊監視器平視拍，看起來差很多。這類研究要讓模型在兩種視角之間認出是同一個人。",
      "這是電腦視覺的小組專題：先把 ViSA 這篇論文的訓練流程跑起來、對照原本的結果，再調整方法看能不能更好。原始方法和程式碼屬於論文作者。",
    ],
    tech: ["PyTorch", "Vision Transformer"],
    github: "https://github.com/Haooo517/ViSA_cvfinal",
    year: 2026,
  },
  {
    slug: "car-damage",
    kind: "research",
    name: "車體損傷偵測",
    summary: "不教模型什麼叫刮痕，只讓它記住每台車原本的樣子。",
    description: [
      "車子出場時多了一道刮痕，要怎麼自動發現？直覺是收集大量刮痕照片來訓練，但損傷長得千奇百怪，永遠收不完。",
      "這裡反過來做：用 PatchCore 替每一台車建立乾淨時的外觀記憶，之後拍到的畫面跟記憶比對，差太多的地方就標出來。不需要標註損傷，沒看過的損傷也有機會抓到。",
    ],
    tech: ["Python", "PyTorch", "PatchCore", "異常偵測"],
    year: 2026,
    note: "合作案，影像資料和驗證數據不公開，這裡只說明做法。",
  },
  {
    slug: "people-finder",
    kind: "research",
    name: "多鏡頭人員搜尋",
    summary: "拿一張照片，找出這個人在哪幾支攝影機出現過。",
    description: [
      "多支攝影機各拍各的，要找一個人得一支一支看。這個後端服務負責把鏡頭、人臉特徵和移動軌跡整理在一起，讓前端可以用照片查詢。",
    ],
    tech: ["Python", "FastAPI", "SQL"],
    year: 2026,
    note: "合作案，程式碼和資料都不公開，這裡只說明用途。",
  },
  {
    slug: "action-detection",
    kind: "research",
    name: "偷竊動作偵測",
    summary: "用人體姿態判斷手在警戒區裡停留太久。",
    description: [
      "先用 YOLO 的姿態模型追蹤每個人的手，再由使用者在畫面上框出警戒區，例如櫃檯。手在裡面停留超過設定的時間就發出警示。",
    ],
    tech: ["Python", "YOLO11 Pose", "OpenCV"],
    year: 2026,
  },
  {
    slug: "mixer-detection",
    kind: "research",
    name: "水泥攪拌車偵測",
    summary: "用 YOLOv8 在監視畫面裡找出攪拌車的滾筒。",
    description: [
      "資料來自兩支攝影機，滾筒有正轉也有反轉。除了訓練偵測模型，也比較了分開訓練和合併訓練的差別。",
    ],
    tech: ["Python", "YOLOv8"],
    year: 2026,
    note: "影像資料不公開。",
  },
  {
    slug: "super-lyricist",
    kind: "research",
    name: "超級詞匠",
    summary: "給主題和情緒，寫出押韻的中文歌詞、歌名和封面。",
    description: [
      "生成式 AI 課的期末專題。歌詞、歌名和歌詞分析交給 LLaMA 3 70B，封面由 Stable Diffusion XL 生成，全部包在一個可以直接操作的介面裡。",
    ],
    tech: ["Python", "LLaMA 3", "Stable Diffusion XL"],
    github: "https://github.com/Haooo517/Generation_AI",
    year: 2025,
  },
  {
    slug: "taiwan-health-map",
    kind: "web",
    name: "空污、吸菸與癌症地圖",
    summary: "把三份台灣公開資料疊在同一張地圖上看。",
    description: [
      "資料視覺化課的期末專題，和同學兩個人一起做。左邊是台灣地圖，右邊可以切換空氣品質、吸菸率和癌症資料，看不同縣市隨時間的變化。",
    ],
    tech: ["D3.js", "Leaflet", "Python"],
    github: "https://github.com/ryan-huang-1213/dataVisualization",
    year: 2024,
  },
  {
    slug: "eduai",
    kind: "web",
    name: "EduAi",
    summary: "用語言模型幫老師看懂課堂討論的教學平台。",
    description: [
      "軟體工程課的大型團隊專題，後端接 Moodle。學生的討論會轉成文字，由語言模型整理成回饋，老師也能上傳教案取得建議。",
      "我負責的是一小部分前端：選單元件和版面字級的調整。",
    ],
    tech: ["JavaScript", "Flask", "Moodle", "Docker"],
    github: "https://github.com/NTNU-SoftwareEngineering/EduAi",
    year: 2024,
  },
  {
    slug: "bole-bilingual",
    kind: "language",
    name: "伯樂大學堂雙語組",
    summary: "把整個新生營翻成英文：簡報、手冊、講稿、社群文案和影片字幕。",
    description: [
      "伯樂大學堂是臺師大的新生營，從輔導員手冊、講稿到社群文案都有英文版。我負責中翻英，並且盡量讓英文版的版面跟中文版一模一樣。",
      "東西太多，所以順手做了工具：一個中英對照的稿件編輯器，左右兩邊同時改、自動存檔；還有一個離線的「雙語組長傳承」網站，把這一屆怎麼做事留給下一屆。",
    ],
    tech: ["中翻英", "Python", "HTML"],
    year: 2026,
  },
  {
    slug: "linkou",
    kind: "language",
    name: "林口笑倒",
    summary: "介紹臺師大林口校區的搞笑雙語簡報。",
    description: [
      "校區介紹通常很無聊，這份從頭到尾都在開玩笑。中英文並排，字體和圖都是為了笑點挑的。",
    ],
    tech: ["簡報設計", "雙語"],
    year: 2026,
  },
  {
    slug: "teaching",
    kind: "language",
    name: "程式課老師",
    summary: "在橘子蘋果教線上程式課，學生叫我訓豪老師。",
    description: [
      "每週固定的線上班，一個人帶好幾個進度不同的學生。備課、記錄每個人學到哪、想下一次怎麼教，做久了反而更清楚自己哪裡沒搞懂。",
    ],
    tech: ["教學"],
    year: 2026,
  },
];
