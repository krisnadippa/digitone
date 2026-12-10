import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KOST DIGITAL — Hunian Kost Modern & Terkelola Digital",
  description:
    "Temukan kamar kost nyaman, bersih, dan siap huni dengan informasi ketersediaan kamar real-time secara digital.",
  openGraph: {
    title: "KOST DIGITAL — Hunian Kost Modern & Terkelola Digital",
    description:
      "Temukan kamar kost nyaman, bersih, dan siap huni dengan informasi ketersediaan kamar real-time secara digital.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FFFDF7] text-[#111111]">
        {children}
      </body>
    </html>
  );
}
