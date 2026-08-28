import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SERENE Dental & Aesthetics | Nha Khoa Thẩm Mỹ Nghỉ Dưỡng Chuẩn 5 Sao",
  description: "Trải nghiệm chăm sóc nụ cười hoàn mỹ trong không gian nha khoa nghỉ dưỡng xanh mát. Công nghệ Thụy Sĩ, không đau buốt, đội ngũ thạc sĩ - bác sĩ đầu ngành.",
  keywords: ["nha khoa", "nha khoa thẩm mỹ", "dán sứ veneer", "niềng răng invisalign", "trồng răng implant", "tẩy trắng răng", "serene dental"],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${plusJakartaSans.variable} ${cormorantGaramond.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F9F6F0] text-[#232926] flex flex-col selection:bg-[#385A48] selection:text-white">
        <AuthProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}