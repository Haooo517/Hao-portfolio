import { Socials } from "@/components/socials";

export const metadata = { title: "聯絡" };

export default function ContactPage() {
  return (
    <div className="page">
      <h1>聯絡</h1>
      <p className="lead">想合作、想聊天，或是發現哪個東西壞了，都歡迎寫信給我。</p>
      <Socials />
    </div>
  );
}
