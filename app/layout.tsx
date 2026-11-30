import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getPortfolio } from "@/lib/api";
import Dock from "@/components/Dock";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPortfolio();
  const title = `${profile.name} - ${profile.headline}`;
  return { title, description: profile.metaDescription, openGraph: { title, description: profile.metaDescription, type: "website" } };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { links } = await getPortfolio();
  return (
    <html lang="en">
      <body className={inter.className}>{children}<Dock links={links} /></body>
    </html>
  );
}
