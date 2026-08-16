import React from "react";
import { Trees, MapPin, Phone, MessageSquare, Clock, Heart } from "lucide-react";
import { generateQuickConsultationUrl } from "@/lib/whatsapp";

export default function Footer() {
  const quickWa = generateQuickConsultationUrl("Info Pemesanan Rumput Gajah Mini");

  return (
    <footer className="bg-[#112419] text-[#CBD8D0] pt-16 pb-24 lg:pb-12 border-t border-[#1C3A29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1E3B2C]">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#2E7D32] flex items-center justify-center text-white shadow-md">
                <Trees className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Jukut<span className="text-[#86efac]">Taman</span>
              </span>
            </div>
            <p className="text-sm text-[#9BB1A4] leading-relaxed max-w-md">
              Pusat pembibitan, penjualan, dan jasa pemasangan rumput gajah mini segar langsung dari petani kebun untuk kawasan <strong>Jakarta, Bogor, Depok, dan Bekasi</strong>.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#86efac]">
              <span className="w-2 h-2 rounded-full bg-[#86efac] animate-pulse"></span>
              <span>Melayani Pesanan Skala Eceran Rumah & Proyek Skala Besar</span>
            </div>
          </div>

          {/* Col 2: Area Coverage */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">
              Wilayah Pengiriman Aktif
            </h4>
            <ul className="space-y-2 text-xs text-[#A1B8AA]">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                <span><strong>DKI Jakarta:</strong> Seluruh Jaksel, Jaktim, Jakbar, Jakpus, Jakut</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                <span><strong>Bogor:</strong> Sentul, Cibinong, Kota Bogor, Bojonggede, Parung</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                <span><strong>Depok:</strong> Cinere, Sawangan, Margonda, Cimanggis, Tapos</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                <span><strong>Bekasi:</strong> Kota & Kab Bekasi, Cibubur, Cikarang, Harapan Indah</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Hours */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider">
              Kontak & Operasional
            </h4>
            <div className="space-y-2 text-xs text-[#A1B8AA]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#86efac] shrink-0" />
                <span>Pengiriman: Setiap Hari (Senin - Minggu)</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#86efac] shrink-0" />
                <span>Respon WhatsApp: 08.00 - 21.00 WIB</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={quickWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#244E36] text-[#86efac] hover:text-white hover:bg-[#2F6547] text-xs font-bold transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                Chat CS via WhatsApp
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#789382] text-center sm:text-left">
          <p>© {new Date().getFullYear()} Jukut Taman Jabodetabek. All rights reserved.</p>
          <p className="flex items-center justify-center gap-1">
            Menghijaukan Jabodetabek dengan Kualitas Asli Petani
          </p>
        </div>
      </div>
    </footer>
  );
}
