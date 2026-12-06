// 보여 주기용 더미 데이터입니다. 실제 내용은 나중에 이 파일만 고치면 됩니다.

export type LinkItem = {
  id: string;
  label: string;
  url: string;
  emoji: string;
};

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즈음에는 AI 개발에 관심이 많아요",
  // 사진: Leroy_Skalstad (Pixabay), CC0 — https://commons.wikimedia.org/wiki/File:Orange_tabby_cat-932269.jpg
  imageUrl: "/avatar-cat.jpg",
};

export const links: LinkItem[] = [
  { id: "github", label: "깃허브", url: "https://github.com/jgonkim", emoji: "🐙" },
  { id: "blog", label: "블로그", url: "https://blog.naver.com/tasmania", emoji: "📝" },
  { id: "email", label: "이메일", url: "mailto:jgonkim@gmail.com", emoji: "✉️" },
];
