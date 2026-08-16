import React from "react";
import { Truck, Award, Users, RefreshCw } from "lucide-react";

export default function TrustMetrics() {
  const metrics = [
    {
      icon: Truck,
      value: "Jalur Kilat Jabodetabek",
      title: "Jakarta, Bogor, Depok, Bekasi",
      description: "Dikirim via armada pickup langsung ke lokasi proyek atau halaman rumah."
    },
    {
      icon: RefreshCw,
      value: "100% Segar Baru Cangkul",
      title: "Tidak Ditimbun di Gudang",
      description: "Rumput dipanen subuh saat kondisi daun & akar sedang dalam kesegaran prima."
    },
    {
      icon: Award,
      value: "1,850+ Proyek Selesai",
      title: "Rumah, Villa & Fasum",
      description: "Dipercaya pemilik rumah pribadi, arsitek lanskap, hingga pengembang perumahan."
    },
    {
      icon: Users,
      value: "Tim Tanam Berpengalaman",
      title: "Rapi, Padat & Tanpa Celah",
      description: "Tenaga ahli khusus taman dengan garansi hidup & gratis pendampingan perawatan."
    }
  ];

  return (
    <section className="py-10 bg-[#EFECE4]/60 border-y border-[#E2DDD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-2xl bg-white/70 backdrop-blur-xs border border-[#E3DFC8]/70 shadow-xs hover:bg-white hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1C3E2B] text-[#86efac] flex items-center justify-center shrink-0 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-extrabold text-base text-[#153422] leading-snug">{item.value}</h2>
                  <p className="text-xs font-bold text-[#3B6647] mt-0.5">{item.title}</p>
                  <p className="text-xs text-[#5C6E61] mt-1 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
