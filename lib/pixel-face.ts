// 我的 Minecraft 皮膚（HaoHoward）正面半身，20 × 20，一個字元就是一格。
// 顏色和排列都是從皮膚檔一格一格搬過來的；換皮膚的話改這張圖和下面的色票。
// H 頭髮和眼睛  S 皮膚  r 腮紅  . 天空，其他是外套、T 恤和胸前的草地方塊
export const FACE = [
  "....................",
  "......HHHHHHHH......",
  "......HHHHHHHH......",
  "......HHHHHHHH......",
  "......HHHHHHHH......",
  "......HHHHHSSH......",
  "......HSHSSHSS......",
  "......SSHSSHSS......",
  "......rSSSSSSr......",
  "..cgaeaadSSdageagc..",
  "..wwwwagwddwcawwww..",
  "..cgaegcwwwwggeagc..",
  "..wwwwacwwwwaawwww..",
  "..cgaeggABCDcgeagc..",
  "..fcgacgEFGIagagcf..",
  "..cgaecaJKLMcgeagc..",
  "..fcgacgNOPQagagcf..",
  "..cgaegawwwwgceagc..",
  "..eeeeggwwwwageeee..",
  "..SSSSacwwwwccSSSS..",
] as const;

export const PALETTE: Record<string, string> = {
  ".": "#a9dcf2",
  "H": "#000000",
  "S": "#ffe8d3",
  "r": "#ffd3c2",
  "a": "#ff9e1f",
  "d": "#dbdbdb",
  "g": "#ffa42e",
  "w": "#ffffff",
  "c": "#ffae45",
  "A": "#1c5e1e",
  "B": "#195b1b",
  "C": "#1c5f1e",
  "D": "#1f6422",
  "E": "#1c621e",
  "F": "#5d300a",
  "G": "#1a581c",
  "I": "#4c290b",
  "J": "#5a310d",
  "K": "#64350c",
  "L": "#5b320d",
  "M": "#633710",
  "N": "#6b380d",
  "O": "#6a3a12",
  "P": "#5a300c",
  "Q": "#723e11",
  "e": "#ff9305",
  "f": "#ffb561",
};

export const SIZE = 20;

/** 兩隻眼睛（1 × 2 格）平常的位置，會跟著游標移動一格 */
export const EYES = [
  { x: 8, y: 6 },
  { x: 11, y: 6 },
] as const;
