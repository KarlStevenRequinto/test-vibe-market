import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "VibeMarket | Buy & Sell Cars and Real Estate",
    template: "%s | VibeMarket",
  },
  description:
    "Discover and list cars, houses, condos, and properties. Browse trending deals with a clean, responsive UI.",
  metadataBase: new URL("https://example.com"),
  robots: { index: true, follow: true },
  openGraph: {
    title: "VibeMarket",
    description:
      "Buy and sell cars and real estate. Explore trending listings.",
    url: "https://example.com",
    siteName: "VibeMarket",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="container-responsive py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">V</span>
            <span className="font-semibold">VibeMarket</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link className="btn-ghost" href="/products">Products</Link>
            <Link className="btn-ghost" href="/profile">Profile</Link>
            <Link className="btn" href="/login">Login</Link>
          </nav>
        </div>
        <main className="container-responsive pb-12">{children}</main>
        <footer className="container-responsive py-10 text-sm text-gray-500">
          © {new Date().getFullYear()} VibeMarket. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
