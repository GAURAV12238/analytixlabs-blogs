import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://analytixlabs.example.com'),
  title: {
    default: "AnalytixLabs Blog — Data Science, AI & Machine Learning",
    template: "%s | AnalytixLabs Blog",
  },
  description:
    "Expert insights on Data Science, Machine Learning, AI, and career growth. Tutorials, roadmaps, interview prep, and more from industry professionals.",
  keywords: [
    "data science",
    "machine learning",
    "artificial intelligence",
    "deep learning",
    "python",
    "career guide",
  ],
  authors: [{ name: "AnalytixLabs Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://analytixlabs.example.com",
    siteName: "AnalytixLabs Blog",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@analytixlabs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased">
        <ThemeProvider>
          <Header />
          <main className="flex-1 pt-20">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
