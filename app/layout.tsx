import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jual Rumput Gajah Mini Segar Jabodetabek | Langsung Petani & Jasa Pasang",
  description: "Suplai rumput gajah mini segar lempengan tebal langsung dicangkul dari kebun. Melayani pengiriman & jasa tanam bergaransi di Jakarta, Bogor, Depok, dan Bekasi. Hitung estimasi biaya via WhatsApp.",
  keywords: [
    "jual rumput gajah mini",
    "rumput gajah mini bogor",
    "rumput taman jakarta",
    "jual rumput jepang bekasi",
    "jasa tanam rumput depok",
    "harga rumput gajah mini per meter",
    "petani rumput gajah mini jabodetabek",
    "tukang taman rumput"
  ],
  authors: [{ name: "Jukut Taman" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#163824",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} font-sans scroll-smooth`}>
      <body className="min-h-screen bg-[#FAF9F5] text-[#153422] antialiased selection:bg-[#2E7D32] selection:text-white">
        {children}
      </body>
    </html>
  );
}
