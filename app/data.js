// RumaKas — data for the Hartono household (fictional figures, November 2026).
// One job: hold every figure the site shows. All amounts are in Indonesian rupiah.

export const HOUSEHOLD = {
  name: 'Keluarga Hartono',
  members: 'Budi, Sari & Dimas (Jakarta)',
  monthLabel: 'November 2026',
};

export const INCOME_SOURCES = [
  { source: 'Gaji Budi (kantor)', amount: 14000000 },
  { source: 'Freelance desain Sari', amount: 3000000 },
  { source: 'Jualan online & lain-lain', amount: 1500000 },
];

export const CATEGORIES = [
  'Belanja Harian',
  'Makan di Luar',
  'Transportasi',
  'Tagihan',
  'Hiburan',
  'Kesehatan',
  'Pendidikan',
  'Lainnya',
];

// November 2026: 48 dated transactions. Type is 'in' or 'out'.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', desc: 'Gaji Budi — PT Nusantara Jaya', category: 'Pemasukan', type: 'in', amount: 14000000 },
  { id: 2, date: '2026-11-01', desc: 'Belanja pasar Minggu pagi', category: 'Belanja Harian', type: 'out', amount: 325000 },
  { id: 3, date: '2026-11-01', desc: 'Token listrik PLN 500 ribu', category: 'Tagihan', type: 'out', amount: 500000 },
  { id: 4, date: '2026-11-02', desc: 'Bensin Pertalite motor', category: 'Transportasi', type: 'out', amount: 60000 },
  { id: 5, date: '2026-11-02', desc: 'Makan siang warteg kantor', category: 'Makan di Luar', type: 'out', amount: 28000 },
  { id: 6, date: '2026-11-03', desc: 'Indomaret — sabun, sampo, tisu', category: 'Belanja Harian', type: 'out', amount: 187500 },
  { id: 7, date: '2026-11-03', desc: 'GoFood — ayam geprek 2 porsi', category: 'Makan di Luar', type: 'out', amount: 64000 },
  { id: 8, date: '2026-11-04', desc: 'Les privat matematika Dimas', category: 'Pendidikan', type: 'out', amount: 250000 },
  { id: 9, date: '2026-11-04', desc: 'Freelance desain — logo kafe', category: 'Pemasukan', type: 'in', amount: 1200000 },
  { id: 10, date: '2026-11-05', desc: 'Iuran RT & kebersihan', category: 'Tagihan', type: 'out', amount: 100000 },
  { id: 11, date: '2026-11-05', desc: 'Belanja mingguan Super Indo', category: 'Belanja Harian', type: 'out', amount: 612000 },
  { id: 12, date: '2026-11-06', desc: 'Tol dalam kota (PP kantor)', category: 'Transportasi', type: 'out', amount: 45000 },
  { id: 13, date: '2026-11-06', desc: 'Nonton bioskop — film keluarga', category: 'Hiburan', type: 'out', amount: 150000 },
  { id: 14, date: '2026-11-07', desc: 'Buku cerita & alat tulis Dimas', category: 'Pendidikan', type: 'out', amount: 132000 },
  { id: 15, date: '2026-11-07', desc: 'Sayur & buah pasar pagi', category: 'Belanja Harian', type: 'out', amount: 145000 },
  { id: 16, date: '2026-11-08', desc: 'Makan malam resto — ulang tahun Sari', category: 'Makan di Luar', type: 'out', amount: 385000 },
  { id: 17, date: '2026-11-09', desc: 'Ongkos ojek online (3x)', category: 'Transportasi', type: 'out', amount: 72000 },
  { id: 18, date: '2026-11-09', desc: 'Vitamin & obat flu Dimas', category: 'Kesehatan', type: 'out', amount: 98500 },
  { id: 19, date: '2026-11-10', desc: 'Internet rumah IndiHome', category: 'Tagihan', type: 'out', amount: 350000 },
  { id: 20, date: '2026-11-10', desc: 'Kopi & roti sarapan', category: 'Makan di Luar', type: 'out', amount: 54000 },
  { id: 21, date: '2026-11-11', desc: 'Belanja bulanan — beras 10 kg', category: 'Belanja Harian', type: 'out', amount: 428000 },
  { id: 22, date: '2026-11-11', desc: 'Jualan online — order Shopee', category: 'Pemasukan', type: 'in', amount: 750000 },
  { id: 23, date: '2026-11-12', desc: 'Servis motor + ganti oli', category: 'Transportasi', type: 'out', amount: 215000 },
  { id: 24, date: '2026-11-12', desc: 'Langganan streaming keluarga', category: 'Hiburan', type: 'out', amount: 99000 },
  { id: 25, date: '2026-11-13', desc: 'Beli daging & ayam pasar', category: 'Belanja Harian', type: 'out', amount: 268000 },
  { id: 26, date: '2026-11-13', desc: 'Konsultasi dokter gigi Sari', category: 'Kesehatan', type: 'out', amount: 300000 },
  { id: 27, date: '2026-11-14', desc: 'SPP sekolah Dimas', category: 'Pendidikan', type: 'out', amount: 850000 },
  { id: 28, date: '2026-11-15', desc: 'Tagihan air PDAM', category: 'Tagihan', type: 'out', amount: 180000 },
  { id: 29, date: '2026-11-15', desc: 'Freelance desain — brosur resto', category: 'Pemasukan', type: 'in', amount: 1800000 },
  { id: 30, date: '2026-11-16', desc: 'Belanja mingguan Super Indo', category: 'Belanja Harian', type: 'out', amount: 534000 },
  { id: 31, date: '2026-11-16', desc: 'Parkir mall & bensin', category: 'Transportasi', type: 'out', amount: 85000 },
  { id: 32, date: '2026-11-17', desc: 'Makan siang bersama rekan kerja', category: 'Makan di Luar', type: 'out', amount: 96000 },
  { id: 33, date: '2026-11-18', desc: 'Cicilan motor NMAX', category: 'Tagihan', type: 'out', amount: 1250000 },
  { id: 34, date: '2026-11-18', desc: 'Jajan pasar & buah', category: 'Belanja Harian', type: 'out', amount: 98000 },
  { id: 35, date: '2026-11-19', desc: 'Top up e-money & pulsa', category: 'Lainnya', type: 'out', amount: 150000 },
  { id: 36, date: '2026-11-19', desc: 'Beli mainan edukasi Dimas', category: 'Hiburan', type: 'out', amount: 175000 },
  { id: 37, date: '2026-11-20', desc: 'Token listrik PLN 300 ribu', category: 'Tagihan', type: 'out', amount: 300000 },
  { id: 38, date: '2026-11-20', desc: 'Belanja pasar akhir pekan', category: 'Belanja Harian', type: 'out', amount: 296000 },
  { id: 39, date: '2026-11-21', desc: 'Kelas renang Dimas (4x)', category: 'Pendidikan', type: 'out', amount: 400000 },
  { id: 40, date: '2026-11-21', desc: 'Makan malam bakso keluarga', category: 'Makan di Luar', type: 'out', amount: 112000 },
  { id: 41, date: '2026-11-22', desc: 'Bensin Pertamax mobil', category: 'Transportasi', type: 'out', amount: 250000 },
  { id: 42, date: '2026-11-22', desc: 'Jualan online — order Tokopedia', category: 'Pemasukan', type: 'in', amount: 750000 },
  { id: 43, date: '2026-11-23', desc: 'Belanja harian — telur, susu, roti', category: 'Belanja Harian', type: 'out', amount: 176000 },
  { id: 44, date: '2026-11-24', desc: 'Pijat & spa Sari', category: 'Kesehatan', type: 'out', amount: 220000 },
  { id: 45, date: '2026-11-24', desc: 'GoFood — nasi padang kantor', category: 'Makan di Luar', type: 'out', amount: 78000 },
  { id: 46, date: '2026-11-25', desc: 'Belanja mingguan Super Indo', category: 'Belanja Harian', type: 'out', amount: 489000 },
  { id: 47, date: '2026-11-25', desc: 'Cukur rambut Budi & Dimas', category: 'Lainnya', type: 'out', amount: 90000 },
  { id: 48, date: '2026-11-26', desc: 'Kado pernikahan sepupu', category: 'Lainnya', type: 'out', amount: 350000 },
  // October 2026, so the month selector really changes the numbers.
  { id: 51, date: '2026-10-02', desc: 'Gaji Budi — PT Nusantara Jaya', category: 'Pemasukan', type: 'in', amount: 14000000 },
  { id: 52, date: '2026-10-03', desc: 'Belanja mingguan Super Indo', category: 'Belanja Harian', type: 'out', amount: 580000 },
  { id: 53, date: '2026-10-05', desc: 'Token listrik PLN', category: 'Tagihan', type: 'out', amount: 450000 },
  { id: 54, date: '2026-10-07', desc: 'SPP sekolah Dimas', category: 'Pendidikan', type: 'out', amount: 850000 },
  { id: 55, date: '2026-10-09', desc: 'Freelance desain — banner toko', category: 'Pemasukan', type: 'in', amount: 1500000 },
  { id: 56, date: '2026-10-11', desc: 'Makan malam resto keluarga', category: 'Makan di Luar', type: 'out', amount: 320000 },
  { id: 57, date: '2026-10-13', desc: 'Bensin & tol dalam kota', category: 'Transportasi', type: 'out', amount: 310000 },
  { id: 58, date: '2026-10-15', desc: 'Tagihan air PDAM', category: 'Tagihan', type: 'out', amount: 175000 },
  { id: 59, date: '2026-10-17', desc: 'Belanja pasar akhir pekan', category: 'Belanja Harian', type: 'out', amount: 410000 },
  { id: 60, date: '2026-10-19', desc: 'Cicilan motor NMAX', category: 'Tagihan', type: 'out', amount: 1250000 },
  { id: 61, date: '2026-10-21', desc: 'Les privat matematika Dimas', category: 'Pendidikan', type: 'out', amount: 250000 },
  { id: 62, date: '2026-10-23', desc: 'Nonton bioskop keluarga', category: 'Hiburan', type: 'out', amount: 140000 },
  { id: 63, date: '2026-10-25', desc: 'Vitamin & cek kesehatan', category: 'Kesehatan', type: 'out', amount: 260000 },
  { id: 64, date: '2026-10-27', desc: 'Belanja bulanan — beras & minyak', category: 'Belanja Harian', type: 'out', amount: 520000 },
  { id: 65, date: '2026-10-29', desc: 'Jualan online — order Shopee', category: 'Pemasukan', type: 'in', amount: 900000 },
  { id: 66, date: '2026-10-30', desc: 'Makan siang & kopi', category: 'Makan di Luar', type: 'out', amount: 145000 },
];

export const BUDGETS = [
  { category: 'Belanja Harian', limit: 4000000, note: 'Pasar, supermarket & kebutuhan dapur' },
  { category: 'Makan di Luar', limit: 1500000, note: 'Resto, GoFood & jajan kantor' },
  { category: 'Transportasi', limit: 1200000, note: 'Bensin, tol, ojek & servis motor' },
  { category: 'Tagihan', limit: 2800000, note: 'Listrik, air, internet & cicilan' },
  { category: 'Hiburan', limit: 800000, note: 'Bioskop, streaming & mainan' },
  { category: 'Kesehatan', limit: 600000, note: 'Dokter, obat & vitamin' },
  { category: 'Pendidikan', limit: 1500000, note: 'SPP, les & buku Dimas' },
  { category: 'Lainnya', limit: 500000, note: 'Pulsa, cukur & keperluan lain' },
];

export const GOALS = [
  { id: 'g1', name: 'Dana Darurat', target: 12000000, saved: 7250000, note: '6x pengeluaran pokok — target Maret 2027' },
  { id: 'g2', name: 'Liburan Keluarga ke Bali', target: 8000000, saved: 3400000, note: 'Tiket, hotel & jajan — berangkat Juni 2027' },
  { id: 'g3', name: 'DP Motor Baru', target: 15000000, saved: 6800000, note: 'Ganti motor lama yang sudah 7 tahun' },
  { id: 'g4', name: 'Renovasi Dapur', target: 10000000, saved: 2150000, note: 'Ganti kitchen set & kompor baru' },
];

export const BILLS = [
  { id: 'b1', name: 'Listrik PLN', amount: 650000, due: '2026-11-20', paid: true, note: 'Token 500rb + 300rb sudah dibeli' },
  { id: 'b2', name: 'Air PDAM', amount: 180000, due: '2026-11-15', paid: true, note: 'Tagihan Oktober–November' },
  { id: 'b3', name: 'Internet IndiHome', amount: 350000, due: '2026-11-10', paid: true, note: 'Paket 50 Mbps, auto-debit' },
  { id: 'b4', name: 'Iuran RT & Kebersihan', amount: 100000, due: '2026-11-05', paid: true, note: 'Dibayar tunai ke Pak RT' },
  { id: 'b5', name: 'Cicilan Motor NMAX', amount: 1250000, due: '2026-11-18', paid: true, note: 'Angsuran ke-14 dari 35' },
  { id: 'b6', name: 'Asuransi Kesehatan', amount: 750000, due: '2026-11-28', paid: false, note: 'Premi bulanan — jatuh tempo 2 hari lagi' },
];

export const MONTHS = [
  { value: '2026-11', label: 'November 2026' },
  { value: '2026-10', label: 'Oktober 2026' },
];

export function monthOf(dateStr) {
  return dateStr.slice(0, 7);
}

export function formatRupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}
