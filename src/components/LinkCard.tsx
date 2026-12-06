import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // mailto: 링크를 새 탭으로 열면 빈 탭이 남으므로, 웹 주소만 새 탭으로 엽니다.
  const isWeb = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      {...(isWeb && { target: "_blank", rel: "noopener noreferrer" })}
      className="flex w-full items-center gap-3 rounded-2xl border border-white/70 bg-white/45 px-5 py-4 text-stone-700 shadow-[0_8px_24px_-12px_rgba(160,82,45,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(160,82,45,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span className="w-6 shrink-0 text-center text-xl leading-none" aria-hidden="true">
        {link.emoji}
      </span>
      <span className="flex-1 text-center text-[15px] font-semibold tracking-tight">
        {link.label}
      </span>
      {/* 이모지와 대칭을 맞춰 라벨을 정중앙에 두기 위한 빈 공간 */}
      <span className="w-6 shrink-0" aria-hidden="true" />
    </a>
  );
}
