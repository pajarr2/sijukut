import React from "react";
import { MessageSquare, Calculator, ShieldCheck, Truck, Sparkles } from "lucide-react";
import { generateQuickConsultationUrl } from "@/lib/whatsapp";

export default function CTASection() {
  const quickWa = generateQuickConsultationUrl("Order Rumput Segar Jabodetabek Sekarang");

  return (
    <section className="py-16 sm:py-20 bg-[#163824] text-white relative overflow-hidden">
      {/* Background soft lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2E7D32]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#86efac]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#244E36] text-[#86efac] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Solusi Taman Asri & Hemat</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight max-w-3xl mx-auto">
          Siap Ubah Halaman Rumah Anda Jadi Hamparan Hijau Segar?
        </h2>

        <p className="text-base sm:text-lg text-[#CFE2D4] max-w-2xl mx-auto leading-relaxed">
          Pesan sekarang, rumput dicangkul subuh besok dan langsung dikirim ke halaman Anda di <strong>Jakarta, Bogor, Depok, atau Bekasi</strong>. Garansi segar & siap tanam!
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href="#kalkulator"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-black text-base bg-[#86efac] text-[#12301D] hover:bg-[#6ee7a0] shadow-xl shadow-[#86efac]/15 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Calculator className="w-5 h-5 text-[#143220]" />
            Hitung Estimasi Biaya
          </a>

          <a
            href={quickWa}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-black text-base bg-[#224A34] text-white hover:bg-[#2A5C41] border border-[#3C6E51] shadow-lg transition-all"
          >
            <MessageSquare className="w-5 h-5 text-[#86efac]" />
            Konsultasi WhatsApp Sekarang
          </a>
        </div>

        {/* Guarantees */}
        <div className="pt-8 border-t border-[#234A33] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#A9CDB5]">
          <div className="flex items-center justify-center gap-2">
            <Truck className="w-4 h-4 text-[#86efac]" />
            <span>Kirim Cepat Armada Khusus</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#86efac]" />
            <span>Garansi Lempengan Segar</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#86efac]" />
            <span>Bisa Bayar COD di Lokasi</span>
          </div>
        </div>

      </div>
    </section>
  );
}
