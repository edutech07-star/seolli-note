import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "설리의 오답노트 🐰",
  description: "AI가 문제 사진을 분석하고 유사 문제를 만들어주는 설리만의 귀여운 오답노트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
