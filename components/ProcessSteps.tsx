import React from "react";
import { MessageCircle, Sprout, Truck, Sparkles, ArrowRight } from "lucide-react";

export default function ProcessSteps() {
  const steps = [
    {
      step: "01",
      icon: MessageCircle,
      title: "Hitung & Kirim via WhatsApp",
      description: "Gunakan kalkulator di web untuk estimasi luas atau langsung chat admin kami dengan mengirimkan foto halaman."
    },
    {
      step: "02",
      icon: Sprout,
      title: "Panen Rumput Segar di Kebun",
      description: "Rumput dicangkul subuh bersama lempengan tanah subur agar akar tetap lembap dan segar bugar."
    },
    {
      step: "03",
      icon: Truck,
      title: "Pengiriman Kilat Jabodetabek",
      description: "Armada pickup langsung menuju alamat Anda di Jakarta, Bogor, Depok, atau Bekasi di hari yang sama."
    },
    {
      step: "04",
      icon: Sparkles,
      title: "Pemasangan Rapi & Selesai",
      description: "Bila memilih paket tanam, tim kami langsung meratakan tanah, menata rumput tanpa celah, dan menaburkan pupuk."
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF9F5] border-t border-[#EAE6DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5EFE8] text-[#164326] text-xs font-bold uppercase tracking-wider mb-3">
            <span>Alur Pemesanan Simpel</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#143220] tracking-tight">
            4 Langkah Mudah Menghijaukan Rumah Anda
          </h2>
          <p className="mt-3 text-base text-[#4D6052]">
            Tanpa repot, tanpa ribet. Dari kebun langsung tertanam rapi di halaman Anda.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-white rounded-3xl p-6 sm:p-7 border border-[#E3DDD1] shadow-lg shadow-[#1C3E2B]/5 flex flex-col justify-between group hover:border-[#1B3E2B] transition-all"
              >
                <div>
                  {/* Step Number Top */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#1B3E2B] text-[#86efac] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-black text-[#D5CEBF] group-hover:text-[#1B3E2B]/30 transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-[#143220] leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#526356] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#F0EBE0] flex items-center text-[11px] font-bold text-[#2E7D32]">
                  <span>Langkah {item.step}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
