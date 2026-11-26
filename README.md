# RumaKas — Anggaran Rumah Tangga Keluarga Hartono

Situs anggaran rumah tangga untuk keluarga fiktif Hartono (Jakarta): ringkasan
bulanan, 48 transaksi November 2026, 8 anggaran, 4 tujuan tabungan, 6 tagihan,
dan laporan dengan grafik — semuanya benar-benar berfungsi di browser desktop
maupun ponsel, tanpa build step dan tanpa permintaan jaringan.

Bounty: https://make.fun/bounty/best-household-budget-site-20261126-1457

[![Bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/freysiatiara/household-budget-site-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/freysiatiara/household-budget-site-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

## Enam bagian (semua lewat tautan di navigasi)

- **Ringkasan** — pemasukan Rp 18.500.000, pengeluaran, sisa uang, grafik per
  kategori, tagihan yang belum dibayar, dan transaksi terakhir.
- **Transaksi** — 48 transaksi November 2026 (plus 16 dari Oktober untuk
  pembanding bulan), filter kategori, pencarian, dan formulir tambah transaksi
  yang langsung memperbarui total dan grafik.
- **Anggaran** — 8 anggaran (Belanja Harian sampai Lainnya) dengan bilah
  progres terpakai vs batas; batasnya bisa diubah dan sisanya langsung berubah.
- **Tujuan Tabungan** — Dana Darurat, Liburan ke Bali, DP Motor, Renovasi
  Dapur; tiap tujuan punya progres dan formulir tambah tabungan.
- **Tagihan** — 6 tagihan dengan tanggal jatuh tempo; tombol "Tandai Lunas"
  mengubah status dan total tunggakan.
- **Laporan** — grafik batang dan donat pengeluaran per kategori, plus
  perbandingan November vs Oktober 2026.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

File statis di `app/` saja: `index.html`, `style.css`, `data.js` (angka),
`charts.js` (grafik canvas), `views.js` (perender tiap bagian), `main.js`
(router + interaksi). Tidak ada framework, tidak ada font atau gambar dari
luar — semua yang ditampilkan berasal dari berkas di `app/`.

## Menyerahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis
`dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.
