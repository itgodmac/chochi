import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Erre | Songwriter",
  description: "Raul Alejandro Ponce Torrealba - Erre One Sheet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} font-[family-name:var(--font-dm-sans)] antialiased bg-[#111] text-white selection:bg-white selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
