export interface CityArea {
  id: string;
  name: string;
  districts: string[];
  deliveryEstimate: string;
  baseDeliveryNote: string;
  isPopular?: boolean;
}

export const CITIES_DATA: CityArea[] = [
  {
    id: "jakarta",
    name: "DKI Jakarta",
    districts: ["Jakarta Selatan", "Jakarta Timur", "Jakarta Barat", "Jakarta Pusat", "Jakarta Utara"],
    deliveryEstimate: "Same Day / H+1 Pagi",
    baseDeliveryNote: "Dikirim langsung armada pickup tertutup dari kebun",
    isPopular: true
  },
  {
    id: "bogor",
    name: "Bogor (Kota & Kabupaten)",
    districts: ["Sentul City", "Cibinong", "Bogor Kota", "Ciawi", "Gunung Putri", "Bojonggede", "Parung"],
    deliveryEstimate: "Pagi Cabut, Siang Tiba (Fast Delivery)",
    baseDeliveryNote: "Dekat kebun pembibitan, gratis konsultasi lokasi untuk pesanan >50m²",
    isPopular: true
  },
  {
    id: "depok",
    name: "Depok",
    districts: ["Cinere", "Sawangan", "Margonda", "Cimanggis", "Sukmajaya", "Beji", "Tapos"],
    deliveryEstimate: "Same Day / H+1 Pagi",
    baseDeliveryNote: "Armada siap antar sampai halaman rumah",
    isPopular: true
  },
  {
    id: "bekasi",
    name: "Bekasi (Kota & Kabupaten)",
    districts: ["Bekasi Barat", "Bekasi Selatan", "Summarecon Bekasi", "Cibubur/Jatisampurna", "Cikarang", "Tambun", "Harapan Indah"],
    deliveryEstimate: "Same Day / H+1 Pagi",
    baseDeliveryNote: "Pengiriman via jalur tol langsung ke lokasi proyek",
    isPopular: true
  }
];
