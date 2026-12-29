import { PageHead } from "@/components/page-head";
import { Socials } from "@/components/socials";

export const metadata = { title: "聯絡" };

export default function ContactPage() {
  return (
    <>
      <PageHead title="聯絡" lead="想合作、想聊天，或是發現哪個東西壞了，都歡迎寫信給我。" />
      <div className="page"><Socials /></div>
    </>
  );
}
