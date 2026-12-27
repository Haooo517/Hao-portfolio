import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import "@fontsource-variable/chiron-goround-tc/index.css";
import "@fontsource-variable/noto-sans-tc/index.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s｜${site.name}` },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.title,
    locale: "zh_TW",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ff6a1a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>
        <a href="#main" className="skip">跳到內容</a>
        <Header />
        <main id="main">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
