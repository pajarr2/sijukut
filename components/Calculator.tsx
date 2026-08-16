"use client";

import React, { useState, useMemo } from "react";
import { PRODUCTS, ADDON_SERVICES } from "@/data/products";
import { CITIES_DATA } from "@/data/cities";
import { formatRupiah, generateWhatsAppOrderUrl } from "@/lib/whatsapp";
import { Calculator, MessageSquare, Check, Sparkles, MapPin, Layers, Info, CheckCircle } from "lucide-react";

export default function CostCalculator() {
  // State for calculation
  const [selectedProductId, setSelectedProductId] = useState<string>("gajah-mini-super");
  const [inputMode, setInputMode] = useState<"direct" | "dimension">("direct");
  
  // Dimensions
  const [length, setLength] = useState<number>(6);
  const [width, setWidth] = useState<number>(4);
  const [directArea, setDirectArea] = useState<number>(24);

  // Addons
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(["jasa-tanam", "pupuk-dasar"]);

  // Location
  const [selectedCityId, setSelectedCityId] = useState<string>("jakarta");
  const [district, setDistrict] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Calculation logic
  const calculatedArea = useMemo(() => {
    if (inputMode === "dimension") {
      return Math.max(1, Math.round(length * width * 10) / 10);
    }
    return Math.max(1, directArea);
  }, [inputMode, length, width, directArea]);

  const selectedProduct = useMemo(() => {
    return PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  }, [selectedProductId]);

  const selectedCity = useMemo(() => {
    return CITIES_DATA.find((c) => c.id === selectedCityId) || CITIES_DATA[0];
  }, [selectedCityId]);

  const activeAddons = useMemo(() => {
    return ADDON_SERVICES.filter((a) => selectedAddonIds.includes(a.id));
  }, [selectedAddonIds]);

  const grassCost = useMemo(() => {
    return calculatedArea * selectedProduct.pricePerMeter;
  }, [calculatedArea, selectedProduct]);

  const addonsCost = useMemo(() => {
    return activeAddons.reduce((acc, curr) => acc + (calculatedArea * curr.pricePerMeter), 0);
  }, [calculatedArea, activeAddons]);

  const totalEstimate = useMemo(() => {
    return grassCost + addonsCost;
  }, [grassCost, addonsCost]);

  // Toggle addon
  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Quick Area Presets
  const setAreaPreset = (val: number) => {
    setInputMode("direct");
    setDirectArea(val);
  };

  // WA URL generator
  const waUrl = useMemo(() => {
    return generateWhatsAppOrderUrl({
      productName: selectedProduct.name,
      pricePerMeter: selectedProduct.pricePerMeter,
      areaSize: calculatedArea,
      cityName: selectedCity.name,
      district: district.trim() || undefined,
      selectedAddons: activeAddons.map((a) => ({
        name: a.name,
        pricePerMeter: a.pricePerMeter,
      })),
      totalPrice: totalEstimate,
      customerName: customerName.trim() || undefined,
      notes: notes.trim() || undefined,
    });
  }, [selectedProduct, calculatedArea, selectedCity, district, activeAddons, totalEstimate, customerName, notes]);

  return (
    <section id="kalkulator" className="py-16 sm:py-24 bg-[#F5F3EC] relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E1ECE3] text-[#164528] text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-4 h-4 text-[#2E7D32]" />
            <span>Kalkulator Estimasi Biaya & Kebutuhan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#143220] tracking-tight">
            Hitung Kebutuhan Rumput Taman Anda Secara Instan
          </h2>
          <p className="mt-3 text-base text-[#4D6052]">
            Masukkan perkiraan luas halaman Anda. Sistem akan menghitung jumlah lempengan rumput dan estimasi biaya secara transparan, lalu kirim langsung ke WhatsApp admin.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form: Parameters Configuration (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-[#1C3E2B]/5 border border-[#E3DFD5] space-y-8">
            
            {/* Step 1: Choose Grass Product */}
            <div>
              <label className="block text-sm font-black text-[#153422] mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#1B3E2B] text-white text-xs flex items-center justify-center font-bold">1</span>
                Pilih Jenis Rumput
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PRODUCTS.map((prod) => {
                  const isSelected = selectedProductId === prod.id;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => setSelectedProductId(prod.id)}
                      className={`relative text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                        isSelected
                          ? "border-[#1B3E2B] bg-[#F1F7F3] shadow-sm"
                          : "border-[#E2DDD3] bg-white hover:border-[#BED6C5]"
                      }`}
                    >
                      {prod.isPopular && (
                        <span className="absolute -top-2.5 right-3 bg-[#2E7D32] text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                          Paling Laris
                        </span>
                      )}
                      <div>
                        <p className="font-extrabold text-sm text-[#143521] leading-snug">{prod.name}</p>
                        <p className="text-[11px] text-[#55695B] mt-0.5 line-clamp-2">{prod.specs.thickness}</p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-[#DFE7E1] flex items-baseline justify-between">
                        <span className="text-sm font-black text-[#1B3E2B]">
                          {formatRupiah(prod.pricePerMeter)}
                        </span>
                        <span className="text-[10px] text-[#526356]">/ m²</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Input Area / Dimensions */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-black text-[#153422] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1B3E2B] text-white text-xs flex items-center justify-center font-bold">2</span>
                  Luas Halaman yang Akan Ditanam
                </label>
                {/* Switch Input Mode */}
                <div className="flex items-center bg-[#ECE9E0] p-1 rounded-xl text-xs font-bold text-[#35483C]">
                  <button
                    type="button"
                    onClick={() => setInputMode("direct")}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      inputMode === "direct" ? "bg-white text-[#153422] shadow-xs" : "hover:text-[#153422]"
                    }`}
                  >
                    Input m²
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode("dimension")}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      inputMode === "dimension" ? "bg-white text-[#153422] shadow-xs" : "hover:text-[#153422]"
                    }`}
                  >
                    Panjang x Lebar
                  </button>
                </div>
              </div>

              {inputMode === "direct" ? (
                <div className="space-y-4 bg-[#FAF9F5] p-5 rounded-2xl border border-[#E7E3D8]">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <input
                        type="number"
                        min="5"
                        max="5000"
                        value={directArea}
                        onChange={(e) => setDirectArea(Number(e.target.value) || 0)}
                        className="w-full text-2xl font-black text-[#153422] px-4 py-3 bg-white rounded-xl border border-[#D5D0C3] focus:outline-none focus:ring-2 focus:ring-[#1B3E2B]"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-extrabold text-[#5B6D60]">
                        Meter Persegi (m²)
                      </span>
                    </div>
                  </div>

                  {/* Range Slider */}
                  <input
                    type="range"
                    min="5"
                    max="200"
                    step="1"
                    value={directArea}
                    onChange={(e) => setDirectArea(Number(e.target.value))}
                    className="w-full h-2 bg-[#D3E3D6] rounded-lg appearance-none cursor-pointer accent-[#1B3E2B]"
                  />

                  {/* Preset Pills */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[#596B5F] font-semibold">Ukuran Populer:</span>
                    {[12, 25, 50, 75, 100, 150].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAreaPreset(preset)}
                        className={`px-2.5 py-1 rounded-lg font-bold border transition-colors ${
                          directArea === preset
                            ? "bg-[#1B3E2B] text-white border-[#1B3E2B]"
                            : "bg-white text-[#2B4434] border-[#D6D2C5] hover:bg-[#EAECE6]"
                        }`}
                      >
                        {preset} m²
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 bg-[#FAF9F5] p-5 rounded-2xl border border-[#E7E3D8]">
                  <div>
                    <label className="block text-xs font-bold text-[#4B5E51] mb-1.5">Panjang (Meter)</label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={length}
                      onChange={(e) => setLength(Number(e.target.value) || 0)}
                      className="w-full text-lg font-black text-[#153422] px-3.5 py-2.5 bg-white rounded-xl border border-[#D5D0C3] focus:outline-none focus:ring-2 focus:ring-[#1B3E2B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4B5E51] mb-1.5">Lebar (Meter)</label>
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={width}
                      onChange={(e) => setWidth(Number(e.target.value) || 0)}
                      className="w-full text-lg font-black text-[#153422] px-3.5 py-2.5 bg-white rounded-xl border border-[#D5D0C3] focus:outline-none focus:ring-2 focus:ring-[#1B3E2B]"
                    />
                  </div>
                  <div className="col-span-2 pt-2 border-t border-[#DFDCD2] flex items-center justify-between text-xs text-[#3E5244] font-medium">
                    <span>Estimasi Luas: <strong>{length}m × {width}m</strong></span>
                    <span className="font-extrabold text-[#1B3E2B] text-sm">{calculatedArea} m²</span>
                  </div>
                </div>
              )}
            </div>

            {/* Step 3: Add-on Services */}
            <div>
              <label className="block text-sm font-black text-[#153422] mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#1B3E2B] text-white text-xs flex items-center justify-center font-bold">3</span>
                Pilih Layanan Tambahan (Opsional)
              </label>
              <div className="space-y-3">
                {ADDON_SERVICES.map((addon) => {
                  const isChecked = selectedAddonIds.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                        isChecked
                          ? "border-[#2E7D32] bg-[#F1F8F3]"
                          : "border-[#E5E1D7] bg-white hover:border-[#C4D9CA]"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                          isChecked ? "bg-[#2E7D32] text-white" : "border-2 border-[#AFABA1] bg-white"
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <p className="font-bold text-sm text-[#143521]">{addon.name}</p>
                          <span className="text-xs font-black text-[#2E7D32]">
                            +{formatRupiah(addon.pricePerMeter)} {addon.unit}
                          </span>
                        </div>
                        <p className="text-xs text-[#55695B] mt-1 leading-relaxed">{addon.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Location Selection */}
            <div>
              <label className="block text-sm font-black text-[#153422] mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#1B3E2B] text-white text-xs flex items-center justify-center font-bold">4</span>
                Wilayah Pengiriman (Jabodetabek)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#4B5E51] mb-1">Kota / Kabupaten</label>
                  <select
                    value={selectedCityId}
                    onChange={(e) => setSelectedCityId(e.target.value)}
                    className="w-full text-sm font-bold text-[#143521] px-4 py-3 bg-[#FAF9F5] rounded-xl border border-[#D5D0C3] focus:outline-none focus:ring-2 focus:ring-[#1B3E2B]"
                  >
                    {CITIES_DATA.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4B5E51] mb-1">Kecamatan / Area (Opsional)</label>
                  <input
                    type="text"
                    placeholder="Contoh: Cibubur / Sentul / Cinere"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full text-sm font-medium text-[#143521] px-4 py-3 bg-[#FAF9F5] rounded-xl border border-[#D5D0C3] focus:outline-none focus:ring-2 focus:ring-[#1B3E2B]"
                  />
                </div>
              </div>
            </div>

            {/* Step 5: Optional Customer Name & Notes */}
            <div className="pt-2 border-t border-[#EBE7DD] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#4B5E51] mb-1">Nama Anda (Opsional)</label>
                <input
                  type="text"
                  placeholder="Contoh: Pak Hendra / Bu Lina"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full text-sm font-medium text-[#143521] px-3.5 py-2.5 bg-[#FAF9F5] rounded-xl border border-[#D5D0C3] focus:outline-none focus:ring-2 focus:ring-[#1B3E2B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#4B5E51] mb-1">Catatan Tambahan (Opsional)</label>
                <input
                  type="text"
                  placeholder="Contoh: Butuh kirim sabtu pagi"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full text-sm font-medium text-[#143521] px-3.5 py-2.5 bg-[#FAF9F5] rounded-xl border border-[#D5D0C3] focus:outline-none focus:ring-2 focus:ring-[#1B3E2B]"
                />
              </div>
            </div>

          </div>

          {/* Right Summary Card (Sticky, 5 cols) */}
          <div className="lg:col-span-5 sticky top-28 space-y-4">
            
            {/* Calculation Result Container */}
            <div className="bg-[#143521] text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#254e34] relative overflow-hidden">
              {/* Background visual glow */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#2E7D32]/25 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-[#244933] pb-4 mb-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#86efac]">
                    Ringkasan Estimasi
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-0.5">
                    {selectedProduct.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs bg-[#244933] text-[#A6D5B4] px-2.5 py-1 rounded-lg font-bold">
                    {calculatedArea} m²
                  </span>
                </div>
              </div>

              {/* Cost breakdown list */}
              <div className="space-y-3 text-sm text-[#CFE2D5] border-b border-[#244933] pb-6">
                <div className="flex items-center justify-between">
                  <span>
                    Rumput ({calculatedArea} m² × {formatRupiah(selectedProduct.pricePerMeter)})
                  </span>
                  <span className="font-bold text-white">{formatRupiah(grassCost)}</span>
                </div>

                {activeAddons.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between text-xs text-[#B2CEBB]">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-[#86efac]" />
                      {addon.name}
                    </span>
                    <span className="font-semibold text-white">
                      +{formatRupiah(addon.pricePerMeter * calculatedArea)}
                    </span>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-2 text-xs text-[#95B79F]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#86efac]" /> Area Pengiriman
                  </span>
                  <span className="font-semibold text-white">
                    {selectedCity.name} {district ? `(${district})` : ""}
                  </span>
                </div>
              </div>

              {/* Total Row */}
              <div className="py-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#86efac] uppercase tracking-wider block">
                      Total Estimasi Biaya
                    </span>
                    <p className="text-[11px] text-[#A3C7AF]">Harga transparan langsung kebun</p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                      {formatRupiah(totalEstimate)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Primary WhatsApp Conversion Button */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-black text-base bg-[#2E7D32] hover:bg-[#388E3C] text-white shadow-lg shadow-[#2E7D32]/30 transition-all hover:scale-[1.02] active:scale-[0.98] group text-center"
              >
                <MessageSquare className="w-5 h-5 fill-current text-white shrink-0 group-hover:animate-bounce" />
                <span>Pesan Estimasi via WhatsApp</span>
              </a>

              {/* Security & Guarantee Notes */}
              <div className="mt-4 pt-4 border-t border-[#244933] space-y-2 text-[11px] text-[#A5C8B2]">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                  <span>Pesan otomatis terformat rapi di chat WhatsApp Anda</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                  <span>Bisa konsultasi & revisi ukuran sebelum deal</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#86efac] shrink-0" />
                  <span>Bisa bayar COD saat rumput tiba di lokasi</span>
                </div>
              </div>

            </div>

            {/* Quick Delivery Info Card */}
            <div className="bg-[#EAE7DD] p-4 rounded-2xl border border-[#DDD8CB] flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#1B3E2B] text-[#86efac] flex items-center justify-center shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <div className="text-xs text-[#3E5244] leading-tight">
                <strong>Tips Hemat:</strong> Pesanan di atas <strong>100 m²</strong> mendapatkan gratis ongkos kirim atau bonus pupuk dasar tambahan.
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
