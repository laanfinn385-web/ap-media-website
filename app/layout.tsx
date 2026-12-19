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
  metadataBase: new URL("https://a-pmedia.com"),
  title: "A&P Media | Instagram Marketing for Online Fitness Coaches",
  description:
    "Marketing for online fitness coaches. We've helped coaches go from zero to their first real intakes and clients from Instagram with the Full Schedule Method.",
  openGraph: {
    siteName: "A&P Media",
    type: "website",
    locale: "en_US",
  },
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
