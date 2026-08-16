"use client";

import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Truck, Sprout, CheckCircle2, Star, Calculator } from "lucide-react";
import { generateQuickConsultationUrl } from "@/lib/whatsapp";

export default function Hero() {
  const quickWa = generateQuickConsultationUrl("Pesan Rumput Gajah Mini Hari Ini");

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Subtle organic background decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#99d2ad]/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#a7d995]/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Value Proposition & Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5EFE7] border border-[#BFDECA] text-[#164326] text-xs sm:text-sm font-semibold shadow-xs">
              <Sprout className="w-4 h-4 text-[#2E7D32]" />
              <span>Petani Rumput Taman Jabodetabek</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]"></span>
              <span className="text-[#3F6B4C]">Stok Segar Setiap Hari</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#132E1D] tracking-tight leading-[1.12]">
              Rumput Gajah Mini Segar, <br className="hidden sm:inline" />
              <span className="relative inline-block text-[#1E5433]">
                Langsung dari Kebun
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#58ad74]/40"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                >
                  <path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="6" fill="none" />
                </svg>
              </span>
              {" "}ke Rumah Anda.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-[#4A5D50] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Lempengan rumput tebal berakar subur, dicangkul pagi hari saat Anda pesan. Solusi praktis taman asri dan hijau lebat untuk area <strong>Jakarta, Bogor, Depok, dan Bekasi</strong>. Lengkap dengan opsi jasa pasang & perataan tanah bergaransi.
            </p>

            {/* Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 pb-1 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1C3A27]">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                <span>Tanpa Perantara (Harga Petani Langsung)</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1C3A27]">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                <span>Bisa Kirim Saja atau Plus Jasa Tanam</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1C3A27]">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                <span>Lempengan Tanah Tebal (Anti Layu)</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#1C3A27]">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                <span>Bisa Bayar COD di Tempat</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <a
                href="#kalkulator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl font-black text-base bg-[#1B3E2B] text-white hover:bg-[#25553b] shadow-xl shadow-[#1B3E2B]/25 transition-all hover:scale-[1.02] active:scale-[0.98] group"
              >
                <Calculator className="w-5 h-5 text-[#86efac]" />
                <span>Hitung Biaya Area Anda</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={quickWa}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl font-bold text-base bg-white text-[#1B3E2B] hover:bg-[#F2F6F3] border border-[#CBDCCF] shadow-sm transition-all hover:border-[#1B3E2B]"
              >
                <Sparkles className="w-4 h-4 text-[#2E7D32]" />
                <span>Konsultasi Gratis via WA</span>
              </a>
            </div>

            {/* Social Trust Pill */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 text-xs text-[#526356] border-t border-[#E5E2D9]">
              <div className="flex items-center gap-1 text-[#E58A13]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="font-bold text-[#233A2A] ml-1 text-sm">4.9/5.0</span>
              </div>
              <span className="text-[#A4B3A8]">•</span>
              <span className="font-medium">Telah Menghijaukan <strong>1,850+</strong> Halaman Rumah di Jabodetabek</span>
            </div>

          </div>

          {/* Right Column: Visual Card Showcase */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Visual Frame */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#1A3826] group">
              <img
                src="https://images.unsplash.com/photo-1592417817098-8f3d69106093?auto=format&fit=crop&w=1000&q=80"
                alt="Hamparan Rumput Gajah Mini Segar di Taman Rumah"
                className="w-full h-[420px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Natural Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1F13]/90 via-[#0C1F13]/20 to-transparent"></div>

              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xl shadow-lg flex items-center gap-2 border border-white/60">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D32] animate-ping"></span>
                <span className="text-xs font-black text-[#153421] tracking-wide">
                  Gajah Mini Super (Grade A)
                </span>
              </div>

              {/* Bottom Card Content inside the image */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/80 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-[#55695B] uppercase tracking-wider">Harga Spesial Petani</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-black text-[#143521]">Rp 18.000</span>
                      <span className="text-xs text-[#526356] font-semibold">/ meter²</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-[#2E7D32] bg-[#E5F2E8] px-2 py-0.5 rounded-md">
                      ✓ Panen Setiap Hari
                    </span>
                    <p className="text-[10px] text-[#697B6D] mt-0.5">Min. Order 10 m²</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#EAE6DB] flex items-center justify-between text-xs text-[#2A4432] font-semibold">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#2E7D32]" /> Kirim Jabodetabek
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" /> Garansi Segar
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Side Guarantee Badge */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#163824] text-white p-4 rounded-2xl shadow-xl border-2 border-[#2C5B3E] items-center gap-3 max-w-[240px]">
              <div className="w-10 h-10 rounded-xl bg-[#2E7D32] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold leading-tight text-[#D7EEDB]">Garansi Hidup & Bebas Rumput Liar</p>
                <p className="text-[10px] text-[#93BFA1] mt-0.5">Pendampingan perawatan via WhatsApp</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
