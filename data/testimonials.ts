export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  projectType: string;
  areaSize: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  badge: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testi-1",
    name: "Bpk. Hendra Pratama",
    role: "Pemilik Rumah",
    location: "Sentul City, Bogor",
    projectType: "Rumput Gajah Mini + Jasa Tanam",
    areaSize: "65 m²",
    rating: 5,
    comment: "Pagi dicabut di kebun, siang langsung dikerjakan sama tim tanamnya. Tanahnya gembur dan rumputnya seger banget gaada yang kuning. Hasilnya 2 minggu udah nyatu rata kayak karpet. Mantap!",
    date: "3 hari yang lalu",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    badge: "Verified Buyer"
  },
  {
    id: "testi-2",
    name: "Ibu Maya Sabrina",
    role: "Pecinta Tanaman",
    location: "Cinere, Depok",
    projectType: "Rumput Gajah Mini Super",
    areaSize: "40 m²",
    rating: 5,
    comment: "Kalkulator di webnya ngebantu banget pas ngitung kebutuhan budget. Begitu klik WA, admin langsung respon kasih tips cara rawat di awal. Pengiriman tepat waktu.",
    date: "1 minggu yang lalu",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    badge: "Verified Buyer"
  },
  {
    id: "testi-3",
    name: "Ir. Dimas Wicaksono",
    role: "Kontraktor Lansekap",
    location: "Pondok Indah, Jakarta Selatan",
    projectType: "Gajah Mini Varigata & Super",
    areaSize: "180 m²",
    rating: 5,
    comment: "Sudah langganan untuk 4 proyek perumahan. Kualitas lempengan tanahnya padat dan tebal jadi rumput tidak gampang rontok pas ditata. Harga grosir langsung petani bikin margin aman.",
    date: "2 minggu yang lalu",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    badge: "Repeat Contractor"
  },
  {
    id: "testi-4",
    name: "Bpk. Rahmat Hidayat",
    role: "Renovasi Rumah Baru",
    location: "Summarecon Bekasi",
    projectType: "Paket Lengkap + Tanah Merah",
    areaSize: "50 m²",
    rating: 5,
    comment: "Tukang tanamnya kerja rapi dan teliti. Sela-sela pojokan dinding dipotong pas. Sangat recommended buat yang ga mau ribet becek-becekan tanam sendiri.",
    date: "1 bulan yang lalu",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    badge: "Verified Buyer"
  }
];

export const BEFORE_AFTER_GALLERY = [
  {
    id: "project-1",
    title: "Taman Depan Rumah Minimalis",
    location: "Cibubur, Jakarta Timur",
    area: "45 m²",
    type: "Rumput Gajah Mini Super",
    beforeImage: "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=600&q=80",
    afterImage: "https://images.unsplash.com/photo-1558904541-efa8c4a08931?auto=format&fit=crop&w=600&q=80",
    timeSpent: "1 Hari Pengerjaan"
  },
  {
    id: "project-2",
    title: "Halaman Belakang & Gazebo",
    location: "Bogor Nirwana Residence",
    area: "80 m²",
    type: "Gajah Mini + Jasa Perataan Tanah",
    beforeImage: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80",
    afterImage: "https://images.unsplash.com/photo-1592417817098-8f3d69106093?auto=format&fit=crop&w=600&q=80",
    timeSpent: "1 Hari Pengerjaan"
  },
  {
    id: "project-3",
    title: "Taman Kantor & Area Santai Ruko",
    location: "Harapan Indah, Bekasi",
    area: "120 m²",
    type: "Paket Lengkap Rumput + Pupuk Dasar",
    beforeImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    afterImage: "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=600&q=80",
    timeSpent: "2 Hari Pengerjaan"
  }
];
