"use client";

import React, { useState } from "react";
import { Trees, Phone, MessageSquare, MapPin, Menu, X } from "lucide-react";
import { generateQuickConsultationUrl } from "@/lib/whatsapp";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const quickWaUrl = generateQuickConsultationUrl("Tanya Ketersediaan & Ongkir");

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-[#153423] text-[#E0EFE6] text-xs sm:text-sm py-2 px-4 border-b border-[#224e37]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#2E7D32] text-white animate-pulse">
              Panen Segar Tiap Subuh
            </span>
            <span>🌿 Suplai Rumput Gajah Mini Langsung dari Petani — Area <strong>Jakarta, Bogor, Depok, Bekasi</strong></span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="hidden md:inline-flex items-center gap-1 text-[#A8D5BA]">
              <MapPin className="w-3.5 h-3.5" /> Garansi Segar Sampai Lokasi
            </span>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#86efac] hover:text-white transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" /> Fast Respon WA 08.00 - 21.00
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E6E4DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-[#1B3E2B] flex items-center justify-center text-white shadow-md shadow-[#1B3E2B]/15 group-hover:bg-[#235339] transition-all">
              <Trees className="w-6 h-6 text-[#86efac]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-[#163322]">
                  Jukut<span className="text-[#2E7D32]">Taman</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-[#E8F0EA] text-[#1B3E2B] px-1.5 py-0.5 rounded">
                  Bogor
                </span>
              </div>
              <p className="text-[11px] text-[#5C6D60] font-medium tracking-tight">
                Spesialis Rumput Gajah Mini & Jasa Tanam
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#324538]">
            <a href="#katalog" className="hover:text-[#1B3E2B] transition-colors py-1">
              Pilihan Rumput
            </a>
            <a href="#kalkulator" className="text-[#225739] hover:text-[#163322] flex items-center gap-1 py-1 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#2E7D32] inline-block animate-ping"></span>
              Hitung Biaya (Kalkulator)
            </a>
            <a href="#keunggulan" className="hover:text-[#1B3E2B] transition-colors py-1">
              Keunggulan
            </a>
            <a href="#portofolio" className="hover:text-[#1B3E2B] transition-colors py-1">
              Hasil Pasang
            </a>
            <a href="#testimoni" className="hover:text-[#1B3E2B] transition-colors py-1">
              Review
            </a>
            <a href="#faq" className="hover:text-[#1B3E2B] transition-colors py-1">
              FAQ
            </a>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#kalkulator"
              className="px-4 py-2.5 text-sm font-bold text-[#1B3E2B] bg-[#EBF3ED] hover:bg-[#DDECE1] rounded-xl transition-all border border-[#C5DDCB]"
            >
              Estimasi Biaya
            </a>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#1B3E2B] text-white hover:bg-[#25553b] shadow-md shadow-[#1B3E2B]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone className="w-4 h-4 text-[#86efac]" />
              Pesan via WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[#1B3E2B] text-white"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5 text-[#86efac]" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#E1DED5] text-[#1B3E2B]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF9F5] border-b border-[#E1DED5] px-4 pt-3 pb-6 space-y-3">
            <div className="flex flex-col space-y-2 text-base font-semibold text-[#25392D]">
              <a
                href="#katalog"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#E8F0EA]"
              >
                Pilihan Rumput & Harga
              </a>
              <a
                href="#kalkulator"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-[#E2ECE4] text-[#163824] font-bold flex items-center justify-between"
              >
                <span>🔥 Hitung Biaya (Kalkulator)</span>
                <span className="text-xs bg-[#2E7D32] text-white px-2 py-0.5 rounded-full">Gratis</span>
              </a>
              <a
                href="#keunggulan"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#E8F0EA]"
              >
                Kenapa Dari Petani?
              </a>
              <a
                href="#portofolio"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#E8F0EA]"
              >
                Hasil Pasang Sebelum-Sesudah
              </a>
              <a
                href="#testimoni"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#E8F0EA]"
              >
                Ulasan Pelanggan
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-[#E8F0EA]"
              >
                Tanya Jawab (FAQ)
              </a>
            </div>

            <div className="pt-2">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-[#1B3E2B] text-white shadow-md shadow-[#1B3E2B]/20"
              >
                <Phone className="w-4 h-4 text-[#86efac]" />
                Hubungi WhatsApp Kami
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
