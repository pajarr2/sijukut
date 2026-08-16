"use client";

import React, { useState } from "react";
import { PRODUCTS } from "@/data/products";
import { formatRupiah, generateWhatsAppOrderUrl } from "@/lib/whatsapp";
import { Check, Sun, Droplets, Scissors, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export default function ProductCatalog() {
  const [activeTab, setActiveTab] = useState<string>("gajah-mini-super");

  const selectedProduct = PRODUCTS.find((p) => p.id === activeTab) || PRODUCTS[0];

  return (
    <section id="katalog" className="py-16 sm:py-24 bg-[#FAF9F5] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5EFE8] text-[#164326] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-[#2E7D32]" />
            <span>Price List & Katalog Spesifikasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#143220] tracking-tight">
            Pilihan Rumput Taman Kualitas Unggul
          </h2>
          <p className="mt-3 text-base text-[#4D6052]">
            Semua rumput dipanen dengan lempengan tanah tebal dan akar aktif siap tumbuh. Cocok untuk iklim tropis Jabodetabek.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((prod) => {
            const isFeatured = prod.isPopular;
            const waOrderUrl = generateWhatsAppOrderUrl({
              productName: prod.name,
              pricePerMeter: prod.pricePerMeter,
              areaSize: 30,
              cityName: "Jabodetabek",
              selectedAddons: [
                { name: "Jasa Tanam Profesional", pricePerMeter: 12000 }
              ],
              totalPrice: (prod.pricePerMeter + 12000) * 30
            });

            return (
              <div
                key={prod.id}
                className={`relative rounded-3xl overflow-hidden bg-white border transition-all duration-300 flex flex-col justify-between ${
                  isFeatured
                    ? "border-2 border-[#1B3E2B] shadow-2xl shadow-[#1B3E2B]/10 ring-4 ring-[#1B3E2B]/5 md:-translate-y-2"
                    : "border-[#E5E1D7] shadow-lg shadow-[#1C3E2B]/5 hover:border-[#BED3C3] hover:-translate-y-1"
                }`}
              >
                {/* Popular Ribbon */}
                {prod.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <span
                      className={`text-xs font-black px-3 py-1 rounded-full shadow-md ${
                        isFeatured
                          ? "bg-[#1B3E2B] text-white"
                          : "bg-white/90 text-[#1B3E2B] backdrop-blur-xs border border-[#CBDCCF]"
                      }`}
                    >
                      {prod.badge}
                    </span>
                  </div>
                )}

                {/* Product Photo */}
                <div className="relative h-56 w-full overflow-hidden bg-[#163322]">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[11px] font-mono text-[#86efac] italic">{prod.latinName}</p>
                    <h3 className="text-xl font-black">{prod.name}</h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  
                  {/* Price Banner */}
                  <div className="flex items-baseline justify-between pb-4 border-b border-[#ECE8DE]">
                    <div>
                      <span className="text-xs text-[#5D6F62] font-semibold">Harga Petani:</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-[#143521]">
                          {formatRupiah(prod.pricePerMeter)}
                        </span>
                        <span className="text-xs text-[#526356] font-bold">/ m²</span>
                      </div>
                    </div>
                    <span className="text-xs bg-[#EAF2EC] text-[#1E4E30] font-bold px-2.5 py-1 rounded-lg">
                      Min. {prod.minOrder} m²
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#465A4C] leading-relaxed">
                    {prod.description}
                  </p>

                  {/* Quick Specs Matrix */}
                  <div className="space-y-2.5 bg-[#FAF9F5] p-4 rounded-2xl border border-[#E9E5DB] text-xs">
                    <div className="flex items-center gap-2 text-[#2A4432]">
                      <Sun className="w-4 h-4 text-[#D97706] shrink-0" />
                      <span><strong>Sinar:</strong> {prod.specs.sunlight}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#2A4432]">
                      <Droplets className="w-4 h-4 text-[#0284C7] shrink-0" />
                      <span><strong>Siram:</strong> {prod.specs.watering}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#2A4432]">
                      <Scissors className="w-4 h-4 text-[#16A34A] shrink-0" />
                      <span><strong>Potong:</strong> {prod.specs.maintenance}</span>
                    </div>
                  </div>

                  {/* Feature Bullets */}
                  <div className="space-y-2">
                    <span className="text-xs font-black text-[#153422] uppercase tracking-wider block">
                      Keunggulan:
                    </span>
                    {prod.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-[#3C5142]">
                        <Check className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 space-y-2">
                    <a
                      href="#kalkulator"
                      className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all ${
                        isFeatured
                          ? "bg-[#1B3E2B] text-white hover:bg-[#25553b] shadow-md shadow-[#1B3E2B]/20"
                          : "bg-[#EBF3ED] text-[#1B3E2B] hover:bg-[#DDECE1] border border-[#C5DDCB]"
                      }`}
                    >
                      <span>Hitung Biaya {prod.name.split(" ")[1] || "Rumput"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 p-6 rounded-3xl bg-[#E8F1EB] border border-[#BFDEC9] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#1B3E2B] text-[#86efac] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-extrabold text-base text-[#153422]">
                Bingung pilih jenis rumput yang cocok untuk kontur tanah rumah Anda?
              </h4>
              <p className="text-xs text-[#43644E] mt-0.5">
                Kirimkan foto halaman Anda ke WhatsApp, tim ahli kami siap memberikan rekomendasi & analisa gratis!
              </p>
            </div>
          </div>
          <a
            href="#kalkulator"
            className="shrink-0 px-6 py-3 bg-[#1B3E2B] text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-[#26573c] transition-colors"
          >
            Buka Kalkulator Estimasi →
          </a>
        </div>

      </div>
    </section>
  );
}
