export const WHATSAPP_PHONE_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp admin yang sebenarnya

export interface OrderEstimatePayload {
  productName: string;
  pricePerMeter: number;
  areaSize: number;
  cityName: string;
  district?: string;
  selectedAddons: {
    name: string;
    pricePerMeter: number;
  }[];
  totalPrice: number;
  customerName?: string;
  notes?: string;
  dateNeeded?: string;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateWhatsAppOrderUrl(payload: OrderEstimatePayload): string {
  const addonsText = payload.selectedAddons.length > 0
    ? payload.selectedAddons.map(a => `   • ${a.name} (+${formatRupiah(a.pricePerMeter)}/m²)`).join("\n")
    : "   • (Tanpa layanan tambahan / Hanya kirim rumput)";

  const message = `Halo Admin *Jukut Taman*, saya ingin order / tanya estimasi rumput:

🌱 *Detail Pesanan:*
• *Produk:* ${payload.productName}
• *Luas Area:* ${payload.areaSize} m²
• *Estimasi Total:* *${formatRupiah(payload.totalPrice)}*

📍 *Lokasi Pengiriman:*
• *Wilayah:* ${payload.cityName}${payload.district ? ` (${payload.district})` : ""}

🛠️ *Layanan Tambahan:*
${addonsText}
${payload.customerName ? `\n👤 *Nama Pemesan:* ${payload.customerName}` : ""}
${payload.notes ? `📝 *Catatan:* ${payload.notes}` : ""}

Apakah stok rumput segar ready dan bisa dijadwalkan pengirimannya? Terima kasih! 🙏`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;
}

export function generateQuickConsultationUrl(topic: string = "Konsultasi Rumput Gajah Mini"): string {
  const message = `Halo Admin *Jukut Taman*, saya ingin konsultasi mengenai: *${topic}*. 
Mohon infokan rekomendasi jenis rumput yang cocok untuk halaman rumah saya di area Jabodetabek. Terima kasih! 🌿`;
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}
