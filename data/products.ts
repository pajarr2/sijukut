export interface Product {
  id: string;
  name: string;
  latinName?: string;
  badge?: string;
  isPopular?: boolean;
  pricePerMeter: number;
  minOrder: number;
  description: string;
  features: string[];
  specs: {
    sunlight: string;
    watering: string;
    maintenance: string;
    growth: string;
    thickness: string;
  };
  image: string;
  idealFor: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "gajah-mini-super",
    name: "Rumput Gajah Mini Super",
    latinName: "Axonopus compressus var. mini",
    badge: "Paling Laris #1",
    isPopular: true,
    pricePerMeter: 18000,
    minOrder: 10,
    description: "Varian terbaik rumput taman rumah dengan daun hijau pekat, tekstur lembut membulat, dan pertumbuhan merayap rapat. Sangat minim perawatan dan tahan injakan.",
    features: [
      "Rumput segar langsung dicangkul dari kebun saat dipesan",
      "Akar sehat dengan tanah lempeng tebal (anti layu)",
      "Pertumbuhan lambat ke atas, hemat biaya potong",
      "Warna hijau tua pekat mengkilap",
      "Cocok untuk area semi-teduh maupun terik matahari"
    ],
    specs: {
      sunlight: "Sinar Matahari Penuh s/d 50% Teduh",
      watering: "1-2x Sehari (awal tanam)",
      maintenance: "Sangat Rendah (potong 2-3 bulan sekali)",
      growth: "Merayap horizontal rapat",
      thickness: "Daun tebal, lembut, tidak menusuk"
    },
    image: "https://images.unsplash.com/photo-1592417817098-8f3d69106093?auto=format&fit=crop&w=800&q=80",
    idealFor: ["Taman Depan Rumah", "Halaman Villa", "Taman Kantor & Ruko", "Area Bermain Anak"]
  },
  {
    id: "gajah-mini-varigata",
    name: "Rumput Gajah Mini Varigata",
    latinName: "Axonopus compressus 'Variegata'",
    badge: "Eksklusif & Estetik",
    isPopular: false,
    pricePerMeter: 25000,
    minOrder: 10,
    description: "Varian unik dengan corak belang putih-krem pada helai daun hijaunya. Memberikan nuansa taman yang cerah, kontras, dan berkelas.",
    features: [
      "Kombinasi warna hijau & garis putih alami yang eksotis",
      "Tekstur daun kaku-lembut artistik",
      "Membuat taman kecil terlihat lebih terang & luas",
      "Bagus dipadukan dengan batu koral & tanaman tropis"
    ],
    specs: {
      sunlight: "Butuh Sinar Matahari Penuh (6-8 jam)",
      watering: "1x Sehari",
      maintenance: "Sedang (jaga kelembapan tanah)",
      growth: "Merayap sedang",
      thickness: "Corak belang alami tahan lama"
    },
    image: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=800&q=80",
    idealFor: ["Taman Kering Modern", "Spot Focal Point Taman", "Border Jalan Setapak", "Taman Tropis Minimalis"]
  },
  {
    id: "rumput-jepang",
    name: "Rumput Jepang / Peking Super",
    latinName: "Zoysia japonica",
    badge: "Tampilan Karpet Rapi",
    isPopular: false,
    pricePerMeter: 22000,
    minOrder: 10,
    description: "Rumput berdaun runcing halus dan sangat rapat menyerupai karpet beludru alami. Cocok untuk taman formal bergaya Zen atau minimalis modern.",
    features: [
      "Kerapatan helai daun sangat tinggi dan rapi",
      "Warna hijau segar terang",
      "Mencegah pertumbuhan rumput liar secara efektif",
      "Memberikan tampilan karpet permadani yang elegan"
    ],
    specs: {
      sunlight: "Wajib Sinar Matahari Penuh 100%",
      watering: "2x Sehari (butuh kelembapan teratur)",
      maintenance: "Tinggi (pemangkasan rutin per bulan)",
      growth: "Tumbuh tegak lurus dan rapat",
      thickness: "Halus, runcing, dan kaku"
    },
    image: "https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=800&q=80",
    idealFor: ["Taman Jepang / Zen", "Halaman Terbuka Luas", "Golf Putting Green Mini", "Taman Mewah"]
  }
];

export interface AddonService {
  id: string;
  name: string;
  pricePerMeter: number;
  unit: string;
  description: string;
  includedByDefault?: boolean;
}

export const ADDON_SERVICES: AddonService[] = [
  {
    id: "jasa-tanam",
    name: "Jasa Tanam & Perataan Tanah Profesional",
    pricePerMeter: 12000,
    unit: "/m²",
    description: "Termasuk pembersihan gulma dasar, perataan/cangkul tanah, penataan rumput presisi tanpa celah, dan pemadatan awal.",
    includedByDefault: true
  },
  {
    id: "tanah-merah",
    name: "Lapisan Tanah Merah Subur Lembang",
    pricePerMeter: 8000,
    unit: "/m²",
    description: "Pondasi media tanam gembur kaya hara untuk memastikan akar cepat menancap kuat dan rumput tidak kuning.",
    includedByDefault: false
  },
  {
    id: "pupuk-dasar",
    name: "Pupuk Dasar Organik + Anti Hama Akar",
    pricePerMeter: 4000,
    unit: "/m²",
    description: "Formula starter khusus perangsang akar dan pencegah jamur/rayap tanah untuk garansi hidup maksimal.",
    includedByDefault: true
  }
];
