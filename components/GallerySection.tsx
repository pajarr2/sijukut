"use client";

import React, { useState } from "react";
import { BEFORE_AFTER_GALLERY } from "@/data/testimonials";
import { Camera, MapPin, Clock, ArrowRight } from "lucide-react";

export default function GallerySection() {
  const [activeSlide, setActiveSlide] = useState<number>(0);

  return (
    <section id="portofolio" className="py-16 sm:py-24 bg-[#ECE8DF]/60 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DFEDE2] text-[#154326] text-xs font-bold uppercase tracking-wider mb-3">
              <Camera className="w-4 h-4 text-[#2E7D32]" />
              <span>Dokumentasi Proyek Asli</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#143220] tracking-tight">
              Transformasi Halaman Rumah Pelanggan Kami
            </h2>
            <p className="mt-2 text-base text-[#4D6052] max-w-2xl">
              Dari tanah tandus/berbatu menjadi hamparan hijau asri nan nyaman dalam waktu singkat.
            </p>
          </div>
          <a
            href="#kalkulator"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1B3E2B] text-white text-xs sm:text-sm font-bold hover:bg-[#28573d] transition-all self-start md:self-auto shadow-md"
          >
            <span>Mau Halaman Seperti Ini? Hitung Biaya</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Gallery Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {BEFORE_AFTER_GALLERY.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-[#DDD6C8] flex flex-col group hover:shadow-xl transition-shadow"
            >
              {/* Image Split / Display */}
              <div className="relative h-64 overflow-hidden bg-black">
                <img
                  src={item.afterImage}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Floating Before Preview Inset */}
                <div className="absolute top-3 right-3 w-28 h-20 rounded-xl overflow-hidden border-2 border-white shadow-lg bg-black">
                  <img
                    src={item.beforeImage}
                    alt="Sebelum ditanam"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] font-bold text-white text-center py-0.5">
                    Kondisi Awal
                  </div>
                </div>

                {/* Badge After */}
                <div className="absolute bottom-3 left-3 bg-[#1B3E2B]/90 backdrop-blur-xs text-white text-[11px] font-extrabold px-3 py-1 rounded-lg border border-white/30">
                  ✓ Hasil Akhir Rapi
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-black text-[#143220] leading-snug">{item.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#526356] mt-2">
                    <span className="flex items-center gap-1 font-semibold text-[#234F33]">
                      <MapPin className="w-3.5 h-3.5 text-[#2E7D32]" />
                      {item.location}
                    </span>
                    <span>•</span>
                    <span className="font-semibold">{item.area}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EAE6DC] flex items-center justify-between text-xs text-[#425949]">
                  <span className="font-medium bg-[#EEF5F0] text-[#1E4A2E] px-2.5 py-1 rounded-md">
                    {item.type}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-[#5B7163]">
                    <Clock className="w-3.5 h-3.5" /> {item.timeSpent}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
