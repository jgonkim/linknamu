import type { Metadata, Viewport } from "next";
// Pretendard (SIL OFL 1.1): 화면에 쓰인 글자 조각만 내려받는 dynamic-subset 버전
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "링크나무",
  description: "내 모든 링크를 한 페이지에 모아 두고, 하나의 URL로 공유하세요.",
};

export const viewport: Viewport = {
  themeColor: "#fdeee0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full font-sans antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
