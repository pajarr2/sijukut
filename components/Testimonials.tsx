import React from "react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Star, MessageSquare, MapPin, CheckCircle, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-16 sm:py-24 bg-[#F4F1E8] scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DFEDE2] text-[#154326] text-xs font-bold uppercase tracking-wider mb-3">
            <Quote className="w-4 h-4 text-[#2E7D32]" />
            <span>Ulasan & Testimoni Pelanggan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#143220] tracking-tight">
            Kepuasan Pelanggan di Jabodetabek
          </h2>
          <p className="mt-3 text-base text-[#4D6052]">
            Dengarkan langsung pengalaman pemilik rumah, arsitek lanskap, dan pengembang yang sudah menggunakan suplai rumput kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 border border-[#DDD6C8] shadow-lg shadow-[#1C3E2B]/5 flex flex-col justify-between hover:shadow-xl transition-all"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold bg-[#EBF3ED] text-[#1B3E2B] px-2 py-0.5 rounded-md">
                    {item.badge}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-[#35483B] leading-relaxed italic mb-6">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              {/* Author & Project Meta */}
              <div className="pt-4 border-t border-[#EDE9DF]">
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#C6DACB]"
                  />
                  <div>
                    <h4 className="font-extrabold text-sm text-[#143220]">{item.name}</h4>
                    <div className="flex items-center gap-1 text-[11px] text-[#55695B]">
                      <MapPin className="w-3 h-3 text-[#2E7D32]" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-dashed border-[#EAE5D9] flex items-center justify-between text-[10px] text-[#5D7062]">
                  <span className="font-medium">{item.projectType}</span>
                  <span className="font-bold text-[#1B3E2B]">{item.areaSize}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
