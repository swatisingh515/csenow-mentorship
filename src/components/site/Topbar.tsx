import Link from "next/link";
import { LINKS } from "@/lib/constants";

export function Topbar() {
  return (
    <div className="topbar">
      <span>📣 <a href={LINKS.telegram} target="_blank" rel="noreferrer">t.me/CSEnow</a></span>
      <span className="tp">|</span>
      <span>🎥 <a href={LINKS.youtube} target="_blank" rel="noreferrer">youtube.com/@csenow</a></span>
      <span className="tp">|</span>
      <span>🏷️ 10% Early Bird — Limited Seats</span>
      <span className="tp">|</span>
      <span><Link href="/admin">🔐 Mentor Login</Link></span>
    </div>
  );
}
