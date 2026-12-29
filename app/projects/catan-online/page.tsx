import { CatanTerminalLoader } from "@/components/catan-terminal-loader";
import { ProjectBody, ProjectHead } from "@/components/project-head";
import { projects } from "@/lib/projects";

const project = projects.find((p) => p.slug === "catan-online")!;
export const metadata = { title: project.name, description: project.summary };

export default function CatanPage() {
  return (
    <article>
      <ProjectHead project={project} hideDemo />
      <div className="page">
      <p className="hint">點一下終端機，再輸入數字操作。地圖大約 100 個字寬，用電腦玩比較舒服。</p>
      <CatanTerminalLoader />
      <section className="prose">
        <h2>玩法</h2>
        <ol>
          <li>主選單選 1 開始遊戲。</li>
          <li>準備階段每人放 2 個村莊和 2 條路，順序是蛇行；第二個村莊會立刻拿到鄰格資源。村莊頂點編號 1 到 54，邊編號 1 到 72。</li>
          <li>每回合先擲骰，鄰格產出資源（城市兩倍），骰到 7 會觸發強盜；接著建造、買賣或用發展卡，再結束回合。</li>
          <li>先拿到 10 分的人獲勝。</li>
        </ol>
      </section>
      <ProjectBody project={project} />
      </div>
    </article>
  );
}
