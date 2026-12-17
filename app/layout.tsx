import type { Metadata } from "next";
import { Sofia_Sans, Archivo_Black } from "next/font/google";
import "./globals.css";

const sofiaSans = Sofia_Sans({
  variable: "--font-sofia",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "A&P Media — Full Schedule Method",
  description:
    "The fully managed growth system for online fitness coaches. 10 intake calls in 60 days — or I keep working for free.",
  verification: {
    other: {
      "facebook-domain-verification": "rykxnztpqx9mj1msui1zst42h4a2b6",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sofiaSans.variable} ${archivoBlack.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
