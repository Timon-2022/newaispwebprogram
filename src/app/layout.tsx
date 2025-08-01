import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PerformanceMonitor } from "@/components/ui/performance-monitor";
import { SkipLink, SkipToNavigation } from "@/components/accessibility/skip-link";
import { SemanticMain } from "@/components/accessibility/semantic-elements";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { ErrorBoundary } from "@/components/error/error-boundary";
import { ToastContainer } from "@/components/ui/user-feedback";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AISP - AI搜索优化专家",
  description: "专注于AI搜索优化的科技公司，为企业提供智能化的搜索引擎优化解决方案，提升品牌在线影响力",
  keywords: ["AI搜索优化", "SEO", "人工智能", "搜索引擎优化", "数字营销"],
  authors: [{ name: "AISP团队" }],
  creator: "AISP",
  publisher: "AISP",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://aisp.com',
    siteName: 'AISP',
    title: 'AISP - AI搜索优化专家',
    description: '专注于AI搜索优化的科技公司，为企业提供智能化的搜索引擎优化解决方案',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AISP - AI搜索优化专家',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AISP - AI搜索优化专家',
    description: '专注于AI搜索优化的科技公司，为企业提供智能化的搜索引擎优化解决方案',
    images: ['/images/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" dir="ltr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema, websiteSchema]),
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <PerformanceMonitor />
        <SkipLink />
        <SkipToNavigation />
        <ErrorBoundary>
          <HeaderWrapper />
          <SemanticMain className="min-h-screen">
            {children}
          </SemanticMain>
          <Footer />
        </ErrorBoundary>
        <ToastContainer />
      </body>
    </html>
  );
}

// 客户端组件来处理路径检测
function HeaderWrapper() {
  return <Header transparent={true} />;
}
