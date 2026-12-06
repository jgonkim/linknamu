// 보여 주기용 더미 데이터입니다. 실제 내용은 나중에 이 파일만 고치면 됩니다.

export type LinkIcon = "github" | "linkedin" | "blog";

export type LinkItem = {
  id: string;
  label: string;
  url: string;
  icon: LinkIcon;
};

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export const profile: Profile = {
  name: "홍길동",
  bio: "웹을 만들고 기록하는 개발자입니다.",
  imageUrl: "/avatar.svg",
};

export const links: LinkItem[] = [
  { id: "github", label: "GitHub", url: "https://github.com/", icon: "github" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/", icon: "linkedin" },
  { id: "blog", label: "Blog", url: "https://example.com/", icon: "blog" },
];
