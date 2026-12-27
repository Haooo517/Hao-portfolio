"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import icon from "@/app/icon.svg";
import { site } from "@/lib/site";

export function Header() {
  const path = usePathname();
  return (
    <header className={path === "/" ? "top top-home" : "top"}>
      <Link href="/" className="top-name">
        <Image src={icon} alt="" width={32} height={32} unoptimized />
        {site.name}
      </Link>
      <nav aria-label="主選單">
        {site.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={path === item.href || path.startsWith(`${item.href}/`) ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
