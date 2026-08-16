"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/faqs";
import { HelpCircle, ChevronDown, MessageSquare } from "lucide-react";
import { generateQuickConsultationUrl } from "@/lib/whatsapp";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string>("faq-1");

  const toggle = (id: string) => {
    setOpenId(openId === id ? "" : id);
  };

  const quickWa = generateQuickConsultationUrl("Tanya Seputar Perawatan Rumput");

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FAF9F5] scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5EFE8] text-[#164326] text-xs font-bold uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-[#2E7D32]" />
            <span>Pertanyaan yang Sering Diajukan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#143220] tracking-tight">
            Semua yang Perlu Anda Ketahui
          </h2>
          <p className="mt-3 text-base text-[#4D6052]">
            Informasi lengkap seputar pemesanan, pengiriman, dan cara merawat rumput gajah mini agar lebat & awet.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? "border-[#1B3E2B] bg-white shadow-lg shadow-[#1C3E2B]/5 ring-1 ring-[#1B3E2B]/10"
                    : "border-[#E4E0D6] bg-white hover:border-[#BED6C5]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#153422]"
                >
                  <span>{faq.question}</span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? "rotate-180 bg-[#1B3E2B] text-white" : "bg-[#EDE9E0] text-[#153422]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pt-1 sm:px-6 text-xs sm:text-sm text-[#46594C] leading-relaxed border-t border-[#F1EEE6]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Question CTA */}
        <div className="mt-12 text-center p-6 rounded-3xl bg-[#EAF2ED] border border-[#C2DEC9] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-extrabold text-base text-[#153422]">
              Punya pertanyaan lain yang belum terjawab di sini?
            </h4>
            <p className="text-xs text-[#476751] mt-0.5">
              Admin kami siap membalas pesan Anda dalam hitungan menit via WhatsApp.
            </p>
          </div>
          <a
            href={quickWa}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1B3E2B] text-white text-xs sm:text-sm font-bold hover:bg-[#25553b] transition-all shadow-md"
          >
            <MessageSquare className="w-4 h-4 text-[#86efac]" />
            Tanya via WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
