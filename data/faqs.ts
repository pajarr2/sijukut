export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "pemesanan" | "pengiriman" | "perawatan" | "jasa_tanam";
}

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Apakah rumput dikirim dalam kondisi segar dan baru dicabut?",
    answer: "Ya, 100% segar! Kami tidak menimbun rumput di gudang kering. Rumput baru dicangkul bersama lempengan tanah suburnya pada pagi/subuh hari sesuai jadwal pesanan Anda, lalu langsung dimuat ke armada pickup untuk dikirim di hari yang sama.",
    category: "pengiriman"
  },
  {
    id: "faq-2",
    question: "Berapa minimal pemesanan dan area mana saja yang dijangkau?",
    answer: "Minimal pemesanan adalah 10 m². Kami melayani pengiriman kilat ke seluruh wilayah DKI Jakarta, Bogor (Kota & Kab), Depok, dan Bekasi. Untuk pesanan skala besar (>100 m²), tersedia diskon harga grosir khusus.",
    category: "pemesanan"
  },
  {
    id: "faq-3",
    question: "Apa bedanya Rumput Gajah Mini Super vs Rumput Jepang?",
    answer: "Rumput Gajah Mini memiliki helai daun lebih lebar, membulat, empuk dipijak, tahan di area agak teduh, dan sangat jarang dipangkas (cukup 2-3 bulan sekali). Sementara Rumput Jepang berdaun jarum runcing, butuh 100% sinar matahari terik, dan butuh pemangkasan rutin 1 bulan sekali.",
    category: "perawatan"
  },
  {
    id: "faq-4",
    question: "Apakah sudah termasuk jasa tanam dan perataan tanah?",
    answer: "Anda bisa memilih hanya beli rumputnya saja (dikirim sampai depan rumah) ATAU pesan 'Paket Plus Tanam'. Pada paket tanam, tim kami sudah menangani pembersihan rumput liar/batu, perataan kontur tanah, penataan rumput presisi, penaburan pupuk dasar, hingga penyiraman perdana.",
    category: "jasa_tanam"
  },
  {
    id: "faq-5",
    question: "Bagaimana cara perawatan di 2 minggu pertama setelah ditanam?",
    answer: "Kuncinya ada di penyiraman: siram 2x sehari (pagi sebelum jam 9 dan sore setelah jam 4) dengan semprotan halus hingga tanah di bawah lempengan basah lembap. Hindari menginjak rumput terlalu sering di 7-10 hari pertama agar akar baru bisa mencengkeram tanah dengan kuat.",
    category: "perawatan"
  },
  {
    id: "faq-6",
    question: "Bagaimana sistem pembayarannya?",
    answer: "Sangat fleksibel dan aman! Pembayaran bisa transfer bank saat barang tiba di lokasi (COD setelah cek kondisi fisik rumput) atau via DP untuk pemesanan proyek skala besar.",
    category: "pemesanan"
  }
];
