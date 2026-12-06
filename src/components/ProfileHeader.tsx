import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className="h-32 w-32 rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
      />
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
        {profile.name}
      </h1>
      <p className="mt-2 text-sm italic text-zinc-500 dark:text-zinc-400">
        {profile.bio}
      </p>
    </header>
  );
}
