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
  download?: { href: string; label: string };
  demo?: string;
  year: number;
  items?: ProjectItem[];
  videos?: ProjectVideo[]; // dedicated section showing one or more playlists / videos
  cover?: string; // optional path under /public; falls back to dynamic OG
  coverAspect?: string; // CSS aspect-ratio (e.g. "1250/375"); defaults to "1200/630"
  kind: Kind; // 作品頁的分類
  thumb?: string; // 只給作品列表用的縮圖；沒填就用 cover
  note?: string; // 詳細頁最下面的補充：合作者、未公開的原因、畫面來源等
  film?: string; // 作品影片，/public 底下的 mp4；同名的 jpg 是封面
  gallery?: { src: string; alt: string; width: number; height: number }[];
};

export type Kind = "game" | "app" | "web";

export const kinds: { id: Kind; label: string }[] = [
  { id: "app", label: "App 與工具" },
  { id: "game", label: "遊戲與地圖" },
  { id: "web", label: "網頁" },
];

// 陣列順序就是顯示順序。只放點得開、看得到的東西；其他的寫在 lib/timeline.ts。
export const projects: Project[] = [
  {
    slug: "c-lock-in",
    film: "/work/c-lock-in.mp4",
    thumb: "/work/c-lock-thumb.webp",
    kind: "app",
    name: "C-Lock In",
    summary: "把一天排成一圈時鐘的 iPhone app。前一晚決定明天怎麼過，隔天照著走。",
    description: [
      "這個點子是某天睡不著的時候想到的：如果每天都要設定一個「明天的時鐘」，會不會比較有自制力？一整天是一個圓環，排好的時段有自己的顏色，沒排的就是一條細細的綠線，代表自由時間。",
      "時段到了會提醒，做完可以打卡，一週結束能回顧自己到底把時間花在哪。常用的日子可以存成範本，依星期幾自動套用；跨午夜的時段、桌面小工具、動態島倒數和 iPhone 行事曆匯入也都做了。",
      "介面上的開關、分頁、時間選擇器幾乎都是自己畫的，沒有用系統元件。圓環點一下會攤開成一條可以拖拉的時間線，光是這個動畫就來回改了很多次。",
      "後來又做了六款儀表風格的錶面：駕駛艙、潛水錶、碼錶、藍圖、示波器，換一款整個 app 的刻度、指針和字體都會跟著換。最近一次改版則是反過來，把畫面上的說明文字刪掉一大半。",
    ],
    tech: ["SwiftUI", "SwiftData", "WidgetKit", "AlarmKit"],
    year: 2026,
    note: "目前是 0.6.0，還沒上架，先裝在自己的手機上試用。影片和上面的時鐘是照 app 的設計重畫的，行程是示範用的。",
  },
  {
    slug: "george",
    kind: "game",
    name: "George",
    summary: "你是一個滑鼠游標，要躲開越來越多的圓點。手機遊戲，這裡先放一個網頁試玩版。",
    description: [
      "以前很喜歡一款叫 Charles 的遊戲，後來它被下架了，就想自己往那個方向做一款。George 做過一版，放了一陣子，2026 年底整個重做。",
      "圓點有轉彎的慣性，所以不是只能逃：繞著圈跑，它們會被拖成一團，再撿一個技能整片清掉，畫面中間會浮出你連續清了幾顆。數量一波一波往上，中間會留時間讓你喘。",
      "手機版現在有 17 種技能、9 個主題。深海的敵人是魚和水母，太空的是行星和飛碟，貓咪主題丟過來的是毛線球。經典主題還是純圓點。",
    ],
    tech: ["Swift", "SpriteKit", "Canvas"],
    demo: "/projects/george",
    thumb: "/work/george.webp",
    cover: "/work/george.webp",
    year: 2026,
    note: "上面是照手機版規則重寫的網頁試玩版，只有經典主題和三種技能。手機版還沒上架。",
  },
  {
    slug: "haomap",
    kind: "app",
    name: "Haomap",
    summary: "找得到飲水機、廁所、垃圾桶、AED 和滅火器的台灣公共設施地圖。",
    description: [
      "在外面想裝水、找廁所、丟垃圾的時候，一般地圖不太幫得上忙。Haomap 只做這件事：打開就看到附近的公共設施，按「最近」直接告訴你走過去要多久。",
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
    name: "麥服",
    summary: "選版本、按開服，朋友就能連進來的 Minecraft 伺服器管理程式。英文名叫 Blocky。",
    description: [
      "以前跟朋友開服，每換一個版本就要重裝 Java、改一堆設定檔。這個 Windows 程式把整件事變成按鈕：選好版本，它自己下載對應的 Java 和伺服器，套上我習慣的預設值就能開。",
      "舊地圖都收在存檔庫裡，換地圖前會自動備份。模組和資料包可以直接在程式裡搜尋安裝，伺服器開不起來時也會試著告訴你原因。",
      "電腦放在家，人在外面也能用手機遙控開關服，朋友則有一個可以看線上人數和連線方式的頁面。",
      "本來只有自己用，後來開源放上 GitHub，中文英文都能切，有新版會自己更新。原本就叫「MC 開服工具」，麥服是後來才取的名字。",
    ],
    tech: ["Python", "pywebview", "Fabric", "Modrinth API", "Tailscale"],
    github: "https://github.com/Haooo517/mc-server-tool",
    download: { href: "https://github.com/Haooo517/mc-server-tool/releases/latest/download/MC-Server-Tool.exe", label: "下載 Windows 版" },
    cover: "/work/mc-server-tool.webp",
    coverAspect: "1860/1185",
    year: 2026,
    note: "畫面是程式的真實介面，伺服器和玩家名稱是示範資料。Minecraft 是 Mojang 的商標，這個工具和 Mojang、Microsoft 沒有關係。",
  },
  {
    slug: "seekers-map",
    kind: "game",
    name: "躲貓貓 Seekers' Map",
    summary: "用問題和地圖推理的 Minecraft 躲貓貓模組。問一題，地圖上就少一塊。",
    description: [
      "一個人躲，其他人找。尋找者輪流問「你頭上看得到天空嗎」「你在我 100 格內嗎」這種問題，答案會直接把地圖上不可能的地方塗掉，最後剩下的那一小塊就是答案。",
      "被問的人也不是只能乖乖回答：每答一題就能抽牌，可以加時間、讓對方的地圖失靈、放一個假人，或丟一個挑戰過去，像是騎豬、做蛋糕、從 100 格高跳下來還要活著，做完之前不能再問。",
      "現在有四十幾個問題和 69 張卡，其中 55 張是挑戰。等人躲好的時候可以玩踩地雷和貪食蛇，每回合結束會重播所有人的路線和線索。卡牌的稀有度是用自己做的調整網頁一張一張拖出來的。",
    ],
    tech: ["Java", "Fabric", "Minecraft 26.4.1"],
    thumb: "/work/seekers-cards.webp",
    year: 2026,
    gallery: [
      { src: "/work/seekers-questions.webp", alt: "尋找者的地圖和問題選單，暗掉的部分是已經排除的區域", width: 1280, height: 720 },
      { src: "/work/seekers-cards.webp", alt: "躲藏者抽牌的畫面，三張牌裡最多選兩張", width: 1280, height: 720 },
      { src: "/work/seekers-hide.webp", alt: "躲藏者在地圖上挑躲藏點", width: 1280, height: 720 },
      { src: "/work/seekers-review.webp", alt: "回合結束後重播尋找者的路線和線索", width: 1280, height: 720 },
    ],
    note: "玩法的起點是 EightSidedSquare 的 Hide and Seek 模組，程式全部重寫。畫面是測試時的實際截圖。還沒公開下載。",
  },
  {
    slug: "check-in",
    thumb: "/work/check-in-thumb.webp",
    kind: "web",
    name: "新生簽到系統",
    summary: "新生報學號就完成簽到，工作人員在後台同步看人數。前台後台都可以自己玩玩看。",
    description: [
      "給新生活動用的簽到網頁：新生自己輸入學號就完成，工作人員在後台管理，中英文都能切換。",
      "新生除了簽到，還能排課程志願序；後台則有各學系的到場人數、用餐統計、請假和離營紀錄、課程分發，以及每 30 秒換一次的簽到 QR Code。",
      "上面就是原本的程式，前台和後台都能操作。只有名單和課程是編的，資料存在你自己的瀏覽器裡，不會送到任何地方，放心亂按。",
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
      "第二版把第一版的黑底光暈全部拿掉，每一頁都從橘色開始，作品放在天空藍上，最後結束在草地底下。首頁那個人就是我在 Minecraft 裡的角色，直接讀皮膚檔，用 WebGL 一格一格搭起來的。你可以把他轉一圈，也可以改掉他身上的方塊。",
      "整個 repo 設計成「我會持續更新」的形式：新作品只要在 projects.ts 加一筆，就會自動出現在列表跟個別頁。",
    ],
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "WebGL"],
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
    demo: "/demos/gsat-paper/index.html",
    cover: "/work/gsat-paper.webp",
    coverAspect: "1440/900",
    year: 2026,
    note: "裡面的示範題目是另外寫的，試卷存在你自己的瀏覽器裡。",
  },
];
