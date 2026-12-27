export type Note = { id: string; name: string; text: string; block: string };

type Pattern = "noise" | "plank" | "brick" | "wool" | "top";
// base 是底色，edge 是比較深的那一階，ink 是上面的字
export const BLOCKS: { id: string; name: string; base: string; edge: string; ink: string; pattern: Pattern; cap?: string }[] = [
  { id: "grass", name: "草地", base: "#9a6a3f", edge: "#8a5c34", ink: "#ffffff", pattern: "top", cap: "#5fae3c" },
  { id: "stone", name: "石頭", base: "#a7abb3", edge: "#989da6", ink: "#1d1b2e", pattern: "noise" },
  { id: "plank", name: "木板", base: "#dcae6c", edge: "#c79655", ink: "#1d1b2e", pattern: "plank" },
  { id: "sand", name: "沙子", base: "#f1dfa6", edge: "#e6d08e", ink: "#1d1b2e", pattern: "noise" },
  { id: "brick", name: "磚頭", base: "#b5503c", edge: "#93402f", ink: "#ffffff", pattern: "brick" },
  { id: "ice", name: "冰塊", base: "#bfe4fb", edge: "#a9d6f3", ink: "#1d1b2e", pattern: "noise" },
  { id: "orange", name: "橘羊毛", base: "#ff8a3d", edge: "#f57a2a", ink: "#1d1b2e", pattern: "wool" },
  { id: "pink", name: "粉紅羊毛", base: "#f9b3cb", edge: "#f2a0bd", ink: "#1d1b2e", pattern: "wool" },
];

/** 16 × 16 的方塊紋理，畫成 SVG 當背景；同一種方塊每次長得都一樣 */
export function texture(id: string) {
  const b = BLOCKS.find((x) => x.id === id) ?? BLOCKS[1];
  let seed = [...b.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7);
  const random = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const dark = (x: number, y: number) => {
    if (b.pattern === "plank") return y % 4 === 3 || (x === (y < 4 || (y > 7 && y < 12) ? 5 : 12) && y % 4 !== 3);
    if (b.pattern === "brick") return y % 4 === 3 || (x + (y % 8 < 4 ? 0 : 4)) % 8 === 7;
    if (b.pattern === "wool") return (x + y * 3) % 5 === 0 && random() > 0.25;
    return random() > 0.76;
  };
  let d = "", cap = "";
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) {
      if (dark(x, y)) d += `M${x} ${y}h1v1h-1z`;
      if (b.cap && (y < 3 || (y === 3 && random() > 0.45))) cap += `M${x} ${y}h1v1h-1z`;
    }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' shape-rendering='crispEdges'><path fill='${b.base}' d='M0 0h16v16H0z'/><path fill='${b.edge}' d='${d}'/>${cap ? `<path fill='${b.cap}' d='${cap}'/>` : ""}</svg>`;
  return { backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, color: b.ink, ...(b.cap && { paddingTop: 40 }) };
}
