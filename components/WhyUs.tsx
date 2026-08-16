import React from "react";
import { Trees, ShieldAlert, BadgeDollarSign, Sprout, CheckCircle2, Clock, ThumbsUp } from "lucide-react";

export default function WhyUs() {
  const comparison = [
    {
      feature: "Kondisi Rumput Saat Dikirim",
      us: "Segar baru dicabut subuh dari kebun, akar lembap dan hidup",
      others: "Sering ditumpuk berhari-hari di toko pinggir jalan hingga layu/kuning"
    },
    {
      feature: "Ketebalan Lempengan Tanah",
      us: "Tanah tebal & padat, akar tidak terputus, 100% cepat hidup",
      others: "Tanah tipis / rontok, akar kering, rawan mati setelah ditanam"
    },
    {
      feature: "Struktur Harga",
      us: "Harga petani tangan pertama tanpa perantara (mulai Rp 18.000/m²)",
      others: "Harga markup perantara lebih mahal 30-50%"
    },
    {
      feature: "Layanan Pasang & Tanam",
      us: "Tukang khusus taman profesional, perataan rapi, penaburan pupuk dasar",
      others: "Hanya lempar barang di depan pagar rumah tanpa panduan"
    },
    {
      feature: "Sistem Pembayaran",
      us: "Bisa COD bayar saat barang sampai & dicek di tempat",
      others: "Wajib lunas duluan tanpa jaminan kualitas rumput"
    }
  ];

  return (
    <section id="keunggulan" className="py-16 sm:py-24 bg-[#FAF9F5] border-t border-[#EAE6DC] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5EFE8] text-[#164326] text-xs font-bold uppercase tracking-wider mb-3">
            <ThumbsUp className="w-4 h-4 text-[#2E7D32]" />
            <span>Kenapa Harus Jukut Taman?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#143220] tracking-tight">
            Perbandingan Kualitas: Petani Langsung vs Penjual Biasa
          </h2>
          <p className="mt-3 text-base text-[#4D6052]">
            Jangan terkecoh harga murah tapi rumput mati dalam 1 minggu. Kami menjamin kualitas lempengan rumput terbaik untuk kepuasan jangka panjang.
          </p>
        </div>

        {/* Comparison Table / Cards */}
        <div className="overflow-hidden rounded-3xl border border-[#DCD6C7] bg-white shadow-xl shadow-[#1C3E2B]/5">
          <div className="grid grid-cols-1 md:grid-cols-12 bg-[#163824] text-white p-5 sm:p-6 font-black text-sm tracking-wide">
            <div className="md:col-span-4 text-[#A7D4B6] uppercase text-xs">Kriteria Kualitas</div>
            <div className="hidden md:block md:col-span-4 text-[#86efac] flex items-center gap-1.5">
              🌿 Jukut Taman (Petani Langsung)
            </div>
            <div className="hidden md:block md:col-span-4 text-[#E2A1A1]">
              ✕ Penjual Umum / Toko Pinggir Jalan
            </div>
          </div>

          <div className="divide-y divide-[#EAE6DC]">
            {comparison.map((item, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12 p-5 sm:p-6 gap-3 md:gap-4 items-center hover:bg-[#FAF9F5] transition-colors">
                
                {/* Feature Name */}
                <div className="md:col-span-4">
                  <span className="font-extrabold text-sm sm:text-base text-[#153422]">{item.feature}</span>
                </div>

                {/* Our Solution */}
                <div className="md:col-span-4 bg-[#F0F7F2] md:bg-transparent p-3 md:p-0 rounded-xl border md:border-0 border-[#CBE2D2]">
                  <div className="md:hidden text-[10px] font-black uppercase text-[#1B3E2B] mb-1">
                    ✓ Jukut Taman
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#184529]">
                    <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>{item.us}</span>
                  </div>
                </div>

                {/* Others */}
                <div className="md:col-span-4 bg-[#FDF4F4] md:bg-transparent p-3 md:p-0 rounded-xl border md:border-0 border-[#F2D1D1]">
                  <div className="md:hidden text-[10px] font-black uppercase text-[#B91C1C] mb-1">
                    ✕ Penjual Lain
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#705252]">
                    <span className="text-[#DC2626] font-bold shrink-0 mt-0.5">✕</span>
                    <span>{item.others}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* 3 Pillars of Service */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 rounded-2xl bg-white border border-[#E2DDD3] shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#E8F0EA] text-[#1B3E2B] flex items-center justify-center font-black">
              1
            </div>
            <h4 className="font-bold text-base text-[#153422]">Rumput Dipanen Sesuai Order</h4>
            <p className="text-xs text-[#526356] leading-relaxed">
              Begitu Anda pesan, tim di kebun langsung mencangkul lempengan rumput segar sehingga daya tahan saat ditanam sangat tinggi.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E2DDD3] shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#E8F0EA] text-[#1B3E2B] flex items-center justify-center font-black">
              2
            </div>
            <h4 className="font-bold text-base text-[#153422]">Garansi Pertumbuhan Hidup</h4>
            <p className="text-xs text-[#526356] leading-relaxed">
              Jika menggunakan jasa tanam kami dan mengikuti panduan siram, kami berikan penggantian rumput jika ada lempengan yang mati dalam 14 hari.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E2DDD3] shadow-xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#E8F0EA] text-[#1B3E2B] flex items-center justify-center font-black">
              3
            </div>
            <h4 className="font-bold text-base text-[#153422]">Free Konsultasi Perawatan</h4>
            <p className="text-xs text-[#526356] leading-relaxed">
              Butuh panduan pemupukan lanjutan atau tips atasi hama? Hubungi tim WhatsApp kami kapan saja tanpa biaya tambahan.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
