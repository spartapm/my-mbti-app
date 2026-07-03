import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "내 성격에 딱 맞는 IT 부캐 찾기 | IT 부캐 MBTI 테스트",
  description:
    "출근길 내 모습으로 알아보는 'IT 부캐' 테스트. 8개의 질문으로 나의 IT 직장인 페르소나를 찾아보세요.",
  openGraph: {
    title: "내 성격에 딱 맞는 IT 부캐 찾기",
    description:
      "협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 직무 페르소나는?",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="relative min-h-screen overflow-x-hidden font-sans antialiased">
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0a18]">
          <div className="absolute -left-24 top-[-10%] h-72 w-72 animate-blob rounded-full bg-indigo-600/30 blur-3xl" />
          <div className="animation-delay-2000 absolute right-[-10%] top-1/3 h-80 w-80 animate-blob rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="animation-delay-4000 absolute bottom-[-15%] left-1/4 h-96 w-96 animate-blob rounded-full bg-purple-600/20 blur-3xl" />
        </div>
        <main className="relative z-10 flex min-h-screen flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}
