import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";

const vazir = localFont({
  src: "../public/Font/Vazirmatn-Black.ttf",
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "پدیده نو | فروشگاه تخصصی کامپیوتر",
  description: "خرید قطعات کامپیوتر و تجهیزات دیجیتال از پدیده نو",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazir.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
