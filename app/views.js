// RumaKas — section renderers. One job: turn the month's figures into HTML
// for each of the six sections. Charts are drawn by charts.js after insert.

import { formatRupiah, formatDate, CATEGORIES } from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pct(part, whole) {
  return whole > 0 ? Math.round((part / whole) * 100) : 0;
}

function barClass(p) {
  if (p >= 100) return 'over';
  if (p >= 80) return 'warn';
  return 'ok';
}

export function renderOverview(s) {
  const topCats = s.byCategory.slice(0, 3);
  const unpaid = s.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const goalSaved = s.goals.reduce((a, g) => a + g.saved, 0);
  const goalTarget = s.goals.reduce((a, g) => a + g.target, 0);
  const recent = [...s.txs].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  return `
  <p class="lede">Selamat datang, ${esc(s.household.name)} — ini ringkasan uang keluarga bulan ${esc(s.monthLabel)}. Pemasukan ${formatRupiah(s.income)}, pengeluaran ${formatRupiah(s.spent)}, sisa ${formatRupiah(s.remaining)}.</p>
  <div class="cards">
    <div class="card stat"><span class="k">Pemasukan</span><strong class="in">${formatRupiah(s.income)}</strong><span class="sub">3 sumber: gaji, freelance &amp; jualan</span></div>
    <div class="card stat"><span class="k">Pengeluaran</span><strong class="out">${formatRupiah(s.spent)}</strong><span class="sub">${s.txs.filter((t) => t.type === 'out').length} transaksi bulan ini</span></div>
    <div class="card stat"><span class="k">Sisa Uang</span><strong>${formatRupiah(s.remaining)}</strong><span class="sub">${pct(s.remaining, s.income)}% dari pemasukan belum terpakai</span></div>
    <div class="card stat"><span class="k">Tabungan Tujuan</span><strong>${formatRupiah(goalSaved)}</strong><span class="sub">dari target ${formatRupiah(goalTarget)} (${pct(goalSaved, goalTarget)}%)</span></div>
  </div>
  <div class="grid2">
    <div class="card">
      <h3>Pengeluaran per Kategori</h3>
      <canvas id="chart-overview" class="chart" aria-label="Grafik batang pengeluaran per kategori"></canvas>
      <p class="hint">Kategori terbesar: <strong>${esc(topCats[0] ? topCats[0].label : '-')}</strong> (${formatRupiah(topCats[0] ? topCats[0].value : 0)}).</p>
    </div>
    <div class="card">
      <h3>Yang Perlu Diperhatikan</h3>
      <ul class="notes">
        <li><strong>${unpaid.length} tagihan belum dibayar</strong> — total ${formatRupiah(unpaidTotal)}${unpaid.length ? ', paling dekat: ' + esc(unpaid[0].name) + ' jatuh tempo ' + formatDate(unpaid[0].due) : ''}.</li>
        ${s.overBudget.map((b) => `<li><strong>${esc(b.category)} lewat anggaran</strong> — terpakai ${formatRupiah(b.spent)} dari batas ${formatRupiah(b.limit)}.</li>`).join('')}
        ${s.overBudget.length === 0 ? '<li>Semua anggaran masih dalam batas bulan ini. Bagus!</li>' : ''}
        <li>Dana darurat sudah ${pct(s.goals[0].saved, s.goals[0].target)}% dari target ${formatRupiah(s.goals[0].target)}.</li>
      </ul>
      <p><a class="btn" href="#/bills">Lihat Tagihan</a> <a class="btn ghost" href="#/budgets">Lihat Anggaran</a></p>
    </div>
  </div>
  <div class="card">
    <h3>Transaksi Terakhir</h3>
    <table class="tx"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
    <tbody>${recent.map((t) => `<tr><td>${formatDate(t.date)}</td><td>${esc(t.desc)}</td><td>${esc(t.category)}</td><td class="num ${t.type === 'in' ? 'in' : 'out'}">${t.type === 'in' ? '+' : '−'} ${formatRupiah(t.amount)}</td></tr>`).join('')}</tbody></table>
    <p><a class="btn ghost" href="#/transactions">Semua Transaksi</a></p>
  </div>`;
}

export function renderTransactions(s) {
  const cats = ['Semua', ...CATEGORIES, 'Pemasukan'];
  const rows = s.filteredTxs;
  return `
  <p class="lede">${rows.length} transaksi pada ${esc(s.monthLabel)} — total masuk ${formatRupiah(s.filteredIn)}, total keluar ${formatRupiah(s.filteredOut)}.</p>
  <form id="add-tx" class="card form">
    <h3>Tambah Transaksi</h3>
    <label>Tanggal <input type="date" name="date" value="2026-11-26" required></label>
    <label>Keterangan <input type="text" name="desc" placeholder="cth. Belanja sayur pasar" required maxlength="80"></label>
    <label>Kategori <select name="category">${CATEGORIES.map((c) => `<option>${esc(c)}</option>`).join('')}</select></label>
    <label>Jenis <select name="type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></label>
    <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="500" placeholder="50000" required></label>
    <button class="btn" type="submit">Simpan Transaksi</button>
    <p class="hint" id="add-tx-msg">Transaksi baru langsung masuk tabel, total, dan grafik.</p>
  </form>
  <div class="filters card">
    <label>Kategori <select id="filter-cat">${cats.map((c) => `<option ${c === s.filterCat ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <label>Cari <input type="search" id="filter-q" placeholder="cth. pasar, listrik, GoFood" value="${esc(s.filterQ)}"></label>
    <button class="btn ghost" id="filter-reset" type="button">Reset</button>
  </div>
  <div class="card">
    <table class="tx"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
    <tbody>${rows.length ? rows.map((t) => `<tr><td>${formatDate(t.date)}</td><td>${esc(t.desc)}</td><td>${esc(t.category)}</td><td class="num ${t.type === 'in' ? 'in' : 'out'}">${t.type === 'in' ? '+' : '−'} ${formatRupiah(t.amount)}</td></tr>`).join('') : '<tr><td colspan="4">Tidak ada transaksi yang cocok. Ubah filter atau tambah transaksi baru.</td></tr>'}</tbody></table>
  </div>`;
}

export function renderBudgets(s) {
  const totalLimit = s.budgetsWithSpent.reduce((a, b) => a + b.limit, 0);
  const totalSpent = s.budgetsWithSpent.reduce((a, b) => a + b.spent, 0);
  return `
  <p class="lede">Anggaran ${esc(s.monthLabel)}: terpakai ${formatRupiah(totalSpent)} dari batas ${formatRupiah(totalLimit)} (${pct(totalSpent, totalLimit)}%). Ubah batasnya dan lihat sisanya langsung berubah.</p>
  <div class="budget-list">
  ${s.budgetsWithSpent.map((b) => {
    const p = pct(b.spent, b.limit);
    const left = b.limit - b.spent;
    return `<div class="card budget">
      <div class="budget-head"><h3>${esc(b.category)}</h3><span class="pct ${barClass(p)}">${p}%</span></div>
      <p class="hint">${esc(b.note)}</p>
      <div class="progress"><span class="${barClass(p)}" style="width:${Math.min(p, 100)}%"></span></div>
      <p>Terpakai <strong>${formatRupiah(b.spent)}</strong> dari ${formatRupiah(b.limit)} — ${left >= 0 ? 'sisa ' + formatRupiah(left) : 'lewat ' + formatRupiah(-left)}</p>
      <label>Batas baru (Rp) <input type="number" class="limit-input" data-category="${esc(b.category)}" value="${b.limit}" min="0" step="50000"></label>
    </div>`;
  }).join('')}
  </div>`;
}

export function renderGoals(s) {
  return `
  <p class="lede">4 tujuan tabungan keluarga — total terkumpul ${formatRupiah(s.goals.reduce((a, g) => a + g.saved, 0))} dari target ${formatRupiah(s.goals.reduce((a, g) => a + g.target, 0))}.</p>
  <div class="budget-list">
  ${s.goals.map((g) => {
    const p = pct(g.saved, g.target);
    const left = g.target - g.saved;
    return `<div class="card goal">
      <div class="budget-head"><h3>${esc(g.name)}</h3><span class="pct ${p >= 100 ? 'ok' : ''}">${p}%</span></div>
      <p class="hint">${esc(g.note)}</p>
      <div class="progress"><span class="ok" style="width:${Math.min(p, 100)}%"></span></div>
      <p>Terkumpul <strong>${formatRupiah(g.saved)}</strong> dari ${formatRupiah(g.target)} — kurang ${formatRupiah(left)}</p>
      <form class="add-goal" data-goal="${esc(g.id)}">
        <label>Tambah tabungan (Rp) <input type="number" name="amount" min="10000" step="10000" placeholder="100000" required></label>
        <button class="btn" type="submit">Tambah ke Tujuan</button>
      </form>
    </div>`;
  }).join('')}
  </div>
  <div class="card"><h3>Tips menabung keluarga kami</h3><p>Kami menyisihkan Rp 2.000.000 setiap tanggal 1, begitu gaji masuk — sebelum belanja apa pun. Dana darurat didahulukan, baru liburan dan renovasi. Setiap ada pemasukan freelance, setengahnya langsung masuk ke tujuan.</p></div>`;
}

export function renderBills(s) {
  const unpaid = s.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((a, b) => a + b.amount, 0);
  const paidTotal = s.bills.filter((b) => b.paid).reduce((a, b) => a + b.amount, 0);
  return `
  <p class="lede">Tagihan ${esc(s.monthLabel)}: ${s.bills.filter((b) => b.paid).length} dari ${s.bills.length} sudah dibayar (${formatRupiah(paidTotal)}). Masih tertunggak ${formatRupiah(unpaidTotal)}.</p>
  <div class="card">
    <table class="tx"><thead><tr><th>Tagihan</th><th>Jatuh Tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead>
    <tbody>${s.bills.map((b) => `<tr>
      <td><strong>${esc(b.name)}</strong><br><span class="hint">${esc(b.note)}</span></td>
      <td>${formatDate(b.due)}</td>
      <td class="num">${formatRupiah(b.amount)}</td>
      <td>${b.paid ? '<span class="tag paid">Lunas</span>' : '<span class="tag due">Belum bayar</span>'}</td>
      <td><button class="btn ${b.paid ? 'ghost' : ''} toggle-bill" data-bill="${esc(b.id)}" type="button">${b.paid ? 'Batalkan' : 'Tandai Lunas'}</button></td>
    </tr>`).join('')}</tbody></table>
  </div>
  <div class="card"><h3>Jadwal bayar kami</h3><p>Listrik dan internet auto-debit tanggal 1 dan 10. Air dibayar ke loket PDAM tiap tanggal 15. Cicilan motor jatuh tempo tanggal 18 — selalu dibayar seminggu lebih awal supaya tidak kena denda. Premi asuransi dibayar manual sebelum tanggal 28.</p></div>`;
}

export function renderReports(s) {
  const oct = s.compare;
  return `
  <p class="lede">Laporan ${esc(s.monthLabel)}: pemasukan ${formatRupiah(s.income)}, pengeluaran ${formatRupiah(s.spent)}, sisa ${formatRupiah(s.remaining)} (${pct(s.remaining, s.income)}% dari pemasukan).</p>
  <div class="grid2">
    <div class="card"><h3>Pengeluaran per Kategori</h3><canvas id="chart-report-bar" class="chart"></canvas></div>
    <div class="card"><h3>Porsi Pengeluaran</h3><canvas id="chart-report-donut" class="chart donut"></canvas>
      <ul class="legend">${s.byCategory.map((c, i) => `<li><span class="dot" style="background:${['#0f766e', '#d97706', '#2563eb', '#dc2626', '#7c3aed', '#0891b2', '#65a30d', '#db2777'][i % 8]}"></span>${esc(c.label)} — ${formatRupiah(c.value)} (${pct(c.value, s.spent)}%)</li>`).join('')}</ul>
    </div>
  </div>
  <div class="card">
    <h3>Bulan Ini vs Bulan Lalu</h3>
    <table class="tx"><thead><tr><th></th><th class="num">Oktober 2026</th><th class="num">November 2026</th><th class="num">Selisih</th></tr></thead>
    <tbody>
      <tr><td>Pemasukan</td><td class="num">${formatRupiah(oct.income)}</td><td class="num">${formatRupiah(s.income)}</td><td class="num ${s.income - oct.income >= 0 ? 'in' : 'out'}">${s.income - oct.income >= 0 ? '+' : '−'} ${formatRupiah(Math.abs(s.income - oct.income))}</td></tr>
      <tr><td>Pengeluaran</td><td class="num">${formatRupiah(oct.spent)}</td><td class="num">${formatRupiah(s.spent)}</td><td class="num ${s.spent - oct.spent <= 0 ? 'in' : 'out'}">${s.spent - oct.spent >= 0 ? '+' : '−'} ${formatRupiah(Math.abs(s.spent - oct.spent))}</td></tr>
      <tr><td>Sisa uang</td><td class="num">${formatRupiah(oct.income - oct.spent)}</td><td class="num">${formatRupiah(s.remaining)}</td><td class="num ${s.remaining - (oct.income - oct.spent) >= 0 ? 'in' : 'out'}">${s.remaining - (oct.income - oct.spent) >= 0 ? '+' : '−'} ${formatRupiah(Math.abs(s.remaining - (oct.income - oct.spent)))}</td></tr>
    </tbody></table>
    <p>${s.spent < oct.spent ? 'Pengeluaran November lebih hemat ' + formatRupiah(oct.spent - s.spent) + ' dibanding Oktober — paling besar penghematan di Tagihan dan Belanja Harian.' : 'Pengeluaran November naik ' + formatRupiah(s.spent - oct.spent) + ' dibanding Oktober — cek kategori Makan di Luar dan Hiburan.'} Sisa uang bulan ini sebaiknya langsung dipindah ke Dana Darurat sebelum tanggal 30.</p>
  </div>`;
}
