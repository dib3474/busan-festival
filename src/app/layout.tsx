import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import Script from "next/script";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "부산축제 모아 | 부산 축제 정보 플랫폼",
    template: "%s | 부산축제 모아"
  },
  description: "부산광역시 전역에서 개최되는 불꽃축제, 바다축제 등 다채롭고 아름다운 축제 정보를 한눈에 파악해 보세요. 실시간 연동 지도와 다양한 필터링 제공.",
  keywords: ["부산축제", "부산여행", "부산가볼만한곳", "부산불꽃축제", "광안리축제", "해운대축제", "부산축제지도"],
  openGraph: {
    title: "부산축제 모아 | 부산 축제 정보 플랫폼",
    description: "부산광역시 전역에서 개최되는 불꽃축제, 바다축제 등 다채롭고 아름다운 축제 정보를 한눈에 파악해 보세요.",
    type: "website",
    locale: "ko_KR",
  },
};

const themeInitializerScript = `
  (function() {
    try {
      const theme = localStorage.getItem('theme');
      if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (_) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-initializer"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitializerScript }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors duration-300">
        <Header />
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
