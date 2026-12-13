import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "من أرض الأرز · ملابس وأزياء أطفال لكل بيت في كل بلد",
  description:
    "متجر ملابس أطفال من القطن الطبيعي — شحن إلى لبنان، السودان، مصر، الأردن، السعودية، الإمارات، المغرب، تونس، العراق وسوريا. الدفع عند الاستلام واستبدال خلال 14 يوماً.",
};

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400..700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_HREF} />
      </head>
      <body>{children}</body>
    </html>
  );
}
