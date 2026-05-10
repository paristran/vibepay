import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VibePay — Money Moves That Hit Different",
  description:
    "Track spending, split bills, and hit your savings goals with AI-powered insights. Built for Gen Z across Australia, Indonesia, Vietnam, and the Philippines.",
  keywords: [
    "finance tracker",
    "bill splitter",
    "savings goals",
    "Gen Z finance",
    "money management",
    "expense tracking",
    "VibePay",
  ],
  openGraph: {
    title: "VibePay — Money Moves That Hit Different",
    description:
      "Track spending, split bills, and hit your savings goals — powered by AI.",
    type: "website",
    locale: "en_AU",
    siteName: "VibePay",
  },
  twitter: {
    card: "summary_large_image",
    title: "VibePay — Money Moves That Hit Different",
    description:
      "Track spending, split bills, and hit your savings goals — powered by AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-dark-950 text-dark-50">
        {children}
      </body>
    </html>
  );
}
