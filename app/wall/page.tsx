import { PageHead } from "@/components/page-head";
import { WallForm } from "@/components/wall-form";
import { readWall } from "@/lib/wall";
import { texture } from "@/lib/wall-blocks";

export const metadata = { title: "留言牆", description: "留一句話，選一塊方塊，一起把牆蓋高。" };
export const revalidate = 60;

export default async function WallPage() {
  const notes = await readWall();
  return (
    <>
    <PageHead title="留言牆" lead="留一句話，選一塊方塊，一起把牆蓋高。" />
    <div className="wall-page">
      <div className="wall-top">
        <WallForm />
      </div>
      {notes.length === 0 ? (
        <p className="wall-empty">牆還沒開始蓋，第一塊讓你放。</p>
      ) : (
        <ol className="wall">
          {notes.map((n) => (
            <li key={n.id} style={{ ...texture(n.block), flexBasis: `${7 + [...n.text].length * 0.62}em` }}>
              <p>{n.text}</p>
              <span>{n.name}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
    </>
  );
}
