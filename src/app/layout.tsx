import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: "Jett Productions | Filmmaker & Electronics Engineer",
  description: "Jett Productions - A showcase of cinematic storytelling and innovative electronics engineering projects",
  keywords: ["Jett Productions", "Filmmaking", "Electronics", "Portfolio", "Engineering", "Creative", "Technology"],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Jett Productions | Filmmaker & Electronics Engineer",
    description: "Jett Productions - A showcase of cinematic storytelling and innovative electronics engineering projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jett Productions | Filmmaker & Electronics Engineer",
    description: "Jett Productions - A showcase of cinematic storytelling and innovative electronics engineering projects",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
