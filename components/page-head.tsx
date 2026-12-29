import Link from "next/link";

/** 每一頁的開頭都是這條橘色，標題和首頁的名字對齊在同一條線上。 */
export function PageHead({ title, lead, back, art, children }: {
  title: string;
  lead?: React.ReactNode;
  back?: { href: string; label: string };
  art?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="page-head">
      <div>
        {back && <Link href={back.href} className="back">{back.label}</Link>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
      {art}
    </div>
  );
}
