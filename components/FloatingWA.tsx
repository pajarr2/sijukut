"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, X, PhoneCall } from "lucide-react";
import { generateQuickConsultationUrl } from "@/lib/whatsapp";

export default function FloatingWA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isTooltipOpen, setIsTooltipOpen] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const quickWa = generateQuickConsultationUrl("Pesan Rumput / Tanya Ongkir Jabodetabek");

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 animate-fade-in">
      
      {/* Tooltip Dialog */}
      {isTooltipOpen && (
        <div className="bg-white rounded-2xl p-3.5 shadow-2xl border border-[#D5E5D9] max-w-[260px] text-xs text-[#1E3B29] relative animate-bounce-subtle">
          <button
            onClick={() => setIsTooltipOpen(false)}
            className="absolute top-2 right-2 text-[#7C9183] hover:text-[#1E3B29]"
            aria-label="Tutup tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#2E7D32] animate-pulse"></span>
            <span className="font-extrabold text-[11px] text-[#2E7D32] uppercase">Admin Online</span>
          </div>
          <p className="font-semibold text-xs leading-snug">
            Butuh info stok segar hari ini atau tanya ongkir ke daerah Anda?
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={quickWa}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] text-white font-extrabold shadow-2xl hover:bg-[#20bd5a] hover:scale-105 active:scale-95 transition-all shadow-[#25D366]/40 group"
        aria-label="Chat WhatsApp Admin"
      >
        <div className="relative">
          <MessageSquare className="w-6 h-6 fill-current text-white" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#E53935] rounded-full border-2 border-white"></span>
        </div>
        <span className="text-sm font-black hidden sm:inline tracking-tight">
          Chat WhatsApp
        </span>
      </a>

    </div>
  );
}
