// RumaKas — canvas charts. One job: draw a bar chart and a donut chart
// from plain numbers. No library, no network, just the 2d canvas context.

const PALETTE = ['#0f766e', '#d97706', '#2563eb', '#dc2626', '#7c3aed', '#0891b2', '#65a30d', '#db2777'];

export function paletteFor(index) {
  return PALETTE[index % PALETTE.length];
}

// Draw a horizontal bar chart: rows of {label, value}. Values are rupiah.
export function drawBarChart(canvas, rows) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  const height = Math.max(40 * rows.length + 24, 120);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = height + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  const max = Math.max(...rows.map((r) => r.value), 1);
  const labelWidth = 132;
  const barArea = width - labelWidth - 92;
  ctx.font = '12px system-ui, sans-serif';
  rows.forEach((row, i) => {
    const y = 14 + i * 40;
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label.length > 18 ? row.label.slice(0, 17) + '…' : row.label, 4, y + 11);
    const barWidth = Math.max(2, (row.value / max) * barArea);
    ctx.fillStyle = paletteFor(i);
    ctx.beginPath();
    ctx.roundRect(labelWidth, y, barWidth, 22, 5);
    ctx.fill();
    ctx.fillStyle = '#374151';
    ctx.fillText(shortRupiah(row.value), labelWidth + barWidth + 8, y + 11);
  });
}

// Draw a donut chart: slices of {label, value}. Legend is drawn beside it.
export function drawDonutChart(canvas, slices) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const size = Math.min(canvas.clientWidth || 300, 300);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, size, size);
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const outer = size / 2 - 8;
  const inner = outer * 0.58;
  let start = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, start, start + sweep);
    ctx.closePath();
    ctx.fillStyle = paletteFor(i);
    ctx.fill();
    start += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Total', cx, cy - 12);
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillText(shortRupiah(total), cx, cy + 10);
}

function shortRupiah(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + n;
}
