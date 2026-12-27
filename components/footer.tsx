import Link from "next/link";
import { Socials } from "./socials";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="foot">
      <p>想聊聊，或是玩到壞掉的東西，都可以找我。</p>
      <Link href="/wall" className="foot-wall">到留言牆放一塊</Link>
      <Socials />
      <small>© {new Date().getFullYear()} {site.name}</small>
    </footer>
  );
}
