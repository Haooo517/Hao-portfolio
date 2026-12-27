export const site = {
  name: "張訓豪",
  title: "張訓豪 Hao",
  description: "張訓豪的個人網站：做過的遊戲、app、地圖、研究和其他東西。",
  url: "https://hao-portfolio-xi.vercel.app",
  author: {
    name: "張訓豪",
    nickname: "Hao",
    email: "howard940517@gmail.com",
    github: "https://github.com/Haooo517",
    instagram: "https://www.instagram.com/haooo.517_/",
  },
  nav: [
    { href: "/projects", label: "作品" },
    { href: "/about", label: "關於我" },
    { href: "/now", label: "近況" },
    { href: "/files", label: "檔案" },
    { href: "/contact", label: "聯絡" },
  ],
  skills: [
    { group: "語言", items: ["Python", "TypeScript", "JavaScript", "Swift", "C", "SQL"] },
    { group: "做介面", items: ["React", "Next.js", "React Native", "SwiftUI", "Vue", "Tailwind CSS"] },
    { group: "做研究", items: ["PyTorch", "LoRA 微調", "YOLO", "D3.js"] },
    { group: "其他", items: ["Supabase", "Firebase", "WebGL", "WebAssembly", "Git", "中英翻譯"] },
  ],
} as const;
