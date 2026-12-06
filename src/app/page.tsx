import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative isolate flex flex-1 justify-center overflow-hidden px-6 pt-20 pb-16 sm:pt-28">
      {/* 유리 카드 뒤로 은은하게 비치는 장식용 빛 번짐 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl" />
      </div>

      <div className="flex w-full max-w-sm flex-col items-center">
        <ProfileHeader profile={profile} />

        <ul className="mt-12 flex w-full flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
