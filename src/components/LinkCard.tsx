import type { LinkItem } from "@/data/profile";
import LinkIcon from "./LinkIcon";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center gap-3 rounded-xl border border-black/10 bg-white px-5 py-4 text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:border-black/20 hover:shadow-md active:translate-y-0 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/30"
    >
      <LinkIcon name={link.icon} />
      <span className="flex-1 text-center font-medium">{link.label}</span>
      {/* 아이콘과 대칭을 맞춰 라벨을 정중앙에 두기 위한 빈 공간 */}
      <span className="h-5 w-5 shrink-0" aria-hidden="true" />
    </a>
  );
}
