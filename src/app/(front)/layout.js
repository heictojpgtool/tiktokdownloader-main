import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { languages, translations } from "@/i18n/translations";

export const metadata = {
  title: "SSSTikTok – TikTok Video Downloader Without Watermark",
  description:
    "Download TikTok videos without watermark in HD quality. Free SSSTikTok downloader for MP4 & MP3 videos online.",
  icons: { icon: "/tiktok-favicon.webp" },
  robots: { index: true, follow: true },
};

function getLangFromPathname(pathname) {
  if (!pathname) return "en";
  const parts = pathname.split("/").filter(Boolean);
  const firstPart = parts[0];
  const isLang = languages.some(l => l.code === firstPart);
  return isLang ? firstPart : "en";
}

export default function RootLayout({ children }) {
  
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/tiktok-favicon.webp" />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}