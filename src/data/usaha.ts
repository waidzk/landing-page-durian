// Semua data usaha ada di file ini. Ubah di sini, halaman ikut berubah.

export const usaha = {
  nama: 'Toko Durian Aki Ompong',
  // Papan di pojok kanan atas: true = "Buka!", false = "Tutup".
  buka: true,
  // Nomor WhatsApp diisi di file .env (WHATSAPP_NUMBER), contoh: 62812xxxxxxx.
  // Selama kosong, tombol tetap membuka WhatsApp tetapi pembeli harus memilih kontak sendiri.
  whatsapp: String(import.meta.env.WHATSAPP_NUMBER ?? '').replace(/\D/g, '').replace(/^0/, '62'),
  // Contoh: 'Setiap hari, 09.00–21.00'. Kosongkan bila tidak ingin ditampilkan.
  jamBuka: '',
  // Contoh: 'Jl. ..., Cikarang Selatan'. Kosongkan bila tidak ingin ditampilkan.
  alamat: '',
  // Tautan profil resmi (Google Maps, Instagram, TikTok, Facebook). Membantu Google mengenali usaha ini.
  profil: [] as string[],
};

// stok: 'ada', 'habis', atau '' (tampil "Tanya stok").
// harga: contoh 'Rp85.000/kg', atau '' bila tidak ingin ditampilkan.
type Varian = { nama: string; rasa: string; warna: string; stok: 'ada' | 'habis' | ''; harga: string };
export const varian: Varian[] = [
  { nama: 'Bawor', rasa: 'Oranye, tebal, manis legit', warna: '#e8772e', stok: '', harga: '' },
  { nama: 'Musangking', rasa: 'Creamy, manis dan pahit', warna: '#08723f', stok: '', harga: '' },
  { nama: 'Black Thorn', rasa: 'Oranye pekat, lembut, manis', warna: '#8f3236', stok: '', harga: '' },
  { nama: 'Montong', rasa: 'Daging tebal, aroma kalem', warna: '#3c4a26', stok: '', harga: '' },
];

export const langkah = [
  { t: 'Pilih', j: 'Tentukan varian dan jumlah buah, lalu kirim lewat WhatsApp.', warna: '#f0b100' },
  { t: 'Sepakat', j: 'Kami balas dengan stok, harga, dan ongkos kirim hari itu.', warna: '#f59a8c' },
  { t: 'Antar', j: 'Setelah Anda setuju, durian berangkat ke alamat Anda.', warna: '#a0c84a' },
];

// Diurutkan dari timur ke barat.
export const area = ['Cikarang', 'Cibitung', 'Tambun', 'Bekasi Timur', 'Bekasi Barat'];

export const tanyaJawab = [
  { t: 'Beli durian di Cikarang, bisa diantar?', j: 'Bisa. Toko Durian Aki Ompong ada di Cikarang dan mengantar ke Cikarang, Cibitung, Tambun, sampai Bekasi. Pesan lewat WhatsApp, durian kami antar ke alamat Anda.' },
  { t: 'Durian apa saja yang dijual?', j: 'Ada durian Bawor, Musangking, Black Thorn, dan Montong. Stok berubah mengikuti musim, jadi tanyakan dulu yang tersedia hari ini.' },
  { t: 'Bagaimana cara tahu harganya?', j: 'Harga durian berubah mengikuti musim dan ukuran buah. Kirim pesan WhatsApp, lalu kami balas dengan harga dan stok hari itu.' },
  { t: 'Berapa ongkos kirimnya?', j: 'Ongkos kirim tergantung jarak ke alamat Anda. Kami sebutkan totalnya sebelum Anda setuju memesan.' },
  { t: 'Alamat saya di luar daftar area, bisa?', j: 'Tulis alamat Anda di pesan. Kami cek dulu apakah bisa diantar.' },
  { t: 'Bagaimana menyimpan durian yang sudah dibuka?', j: 'Masukkan daging buah ke wadah kedap udara dan simpan di kulkas. Paling enak dihabiskan dalam 2–3 hari, atau bekukan bila ingin lebih lama.' },
];

export const linkWa = (pesan: string) =>
  `https://wa.me/${usaha.whatsapp}?text=${encodeURIComponent(pesan)}`;
