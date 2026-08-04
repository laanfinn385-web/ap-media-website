import type { Metadata } from "next";
import { Sofia_Sans } from "next/font/google";
import "./globals.css";

const sofiaSans = Sofia_Sans({
  variable: "--font-sofia",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A&P Media — Full Schedule Method",
  description:
    "The fully managed growth system for online fitness coaches in the Netherlands. 10 intake calls in 60 days — or I keep working for free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sofiaSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
