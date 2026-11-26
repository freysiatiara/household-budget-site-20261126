// RumaKas — router and interactions. One job: keep the six sections in sync
// with one shared state (month, transactions, budgets, goals, bills) and
// re-render the visible section whenever anything changes.

import { HOUSEHOLD, TRANSACTIONS, BUDGETS, GOALS, BILLS, MONTHS, CATEGORIES, monthOf } from './data.js';
import { drawBarChart, drawDonutChart } from './charts.js';
import { renderOverview, renderTransactions, renderBudgets, renderGoals, renderBills, renderReports } from './views.js';

const state = {
  month: '2026-11',
  txs: TRANSACTIONS.map((t) => ({ ...t })),
  budgets: BUDGETS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  bills: BILLS.map((b) => ({ ...b })),
  filterCat: 'Semua',
  filterQ: '',
  nextId: 100,
};

const SECTIONS = [
  { hash: '#/overview', id: 'overview', title: 'Ringkasan', render: renderOverview },
  { hash: '#/transactions', id: 'transactions', title: 'Transaksi', render: renderTransactions },
  { hash: '#/budgets', id: 'budgets', title: 'Anggaran', render: renderBudgets },
  { hash: '#/goals', id: 'goals', title: 'Tujuan Tabungan', render: renderGoals },
  { hash: '#/bills', id: 'bills', title: 'Tagihan', render: renderBills },
  { hash: '#/reports', id: 'reports', title: 'Laporan', render: renderReports },
];

function monthLabel() {
  const m = MONTHS.find((x) => x.value === state.month);
  return m ? m.label : state.month;
}

function monthTxs(month) {
  return state.txs.filter((t) => monthOf(t.date) === month);
}

function sum(txs, type) {
  return txs.filter((t) => t.type === type).reduce((a, t) => a + t.amount, 0);
}

function byCategory(txs) {
  return CATEGORIES.map((label) => ({
    label,
    value: txs.filter((t) => t.type === 'out' && t.category === label).reduce((a, t) => a + t.amount, 0),
  }))
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);
}

function buildViewState() {
  const txs = monthTxs(state.month);
  const income = sum(txs, 'in');
  const spent = sum(txs, 'out');
  const cats = byCategory(txs);
  const budgetsWithSpent = state.budgets.map((b) => ({
    ...b,
    spent: txs.filter((t) => t.type === 'out' && t.category === b.category).reduce((a, t) => a + t.amount, 0),
  }));
  const filteredTxs = [...txs]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((t) => (state.filterCat === 'Semua' ? true : t.category === state.filterCat))
    .filter((t) => (state.filterQ ? (t.desc + ' ' + t.category).toLowerCase().includes(state.filterQ.toLowerCase()) : true));
  const oct = monthTxs('2026-10');
  return {
    household: HOUSEHOLD,
    month: state.month,
    monthLabel: monthLabel(),
    txs,
    income,
    spent,
    remaining: income - spent,
    byCategory: cats,
    budgetsWithSpent,
    overBudget: budgetsWithSpent.filter((b) => b.spent > b.limit),
    goals: state.goals,
    bills: state.bills,
    filteredTxs,
    filteredIn: sum(filteredTxs, 'in'),
    filteredOut: sum(filteredTxs, 'out'),
    filterCat: state.filterCat,
    filterQ: state.filterQ,
    compare: { income: sum(oct, 'in'), spent: sum(oct, 'out') },
  };
}

function currentSection() {
  const hash = window.location.hash || '#/overview';
  return SECTIONS.find((s) => s.hash === hash) || SECTIONS[0];
}

function render() {
  const sec = currentSection();
  const vs = buildViewState();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === sec.hash);
    if (a.getAttribute('href') === sec.hash) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.querySelectorAll('main section').forEach((el) => {
    el.hidden = el.id !== 'section-' + sec.id;
  });
  const host = document.getElementById('section-' + sec.id);
  host.querySelector('.section-body').innerHTML = sec.render(vs);
  const titleEl = document.getElementById('page-title');
  if (sec.id === 'overview' && titleEl) titleEl.textContent = sec.title;
  if (sec.id === 'overview') {
    const c = document.getElementById('chart-overview');
    if (c) drawBarChart(c, vs.byCategory);
  }
  if (sec.id === 'reports') {
    const bar = document.getElementById('chart-report-bar');
    const donut = document.getElementById('chart-report-donut');
    if (bar) drawBarChart(bar, vs.byCategory);
    if (donut) drawDonutChart(donut, vs.byCategory);
  }
  wireSection(sec.id);
}

function wireSection(id) {
  if (id === 'transactions') {
    const form = document.getElementById('add-tx');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const amount = Number(data.get('amount'));
        if (!amount || amount <= 0) return;
        state.txs.push({
          id: state.nextId++,
          date: String(data.get('date') || '2026-11-26'),
          desc: String(data.get('desc') || '').trim() || 'Transaksi baru',
          category: String(data.get('category')),
          type: String(data.get('type')),
          amount,
        });
        form.reset();
        const msg = document.getElementById('add-tx-msg');
        render();
        const after = document.getElementById('add-tx-msg');
        if (after) after.textContent = 'Tersimpan! Total dan grafik sudah diperbarui.';
      });
    }
    const cat = document.getElementById('filter-cat');
    if (cat) cat.addEventListener('change', () => { state.filterCat = cat.value; render(); });
    const q = document.getElementById('filter-q');
    if (q) q.addEventListener('input', () => { state.filterQ = q.value; render(); const nq = document.getElementById('filter-q'); if (nq) { nq.focus(); nq.setSelectionRange(nq.value.length, nq.value.length); } });
    const reset = document.getElementById('filter-reset');
    if (reset) reset.addEventListener('click', () => { state.filterCat = 'Semua'; state.filterQ = ''; render(); });
  }
  if (id === 'budgets') {
    document.querySelectorAll('.limit-input').forEach((input) => {
      input.addEventListener('change', () => {
        const b = state.budgets.find((x) => x.category === input.dataset.category);
        if (b) {
          const v = Number(input.value);
          if (Number.isFinite(v) && v >= 0) b.limit = v;
        }
        render();
      });
    });
  }
  if (id === 'goals') {
    document.querySelectorAll('.add-goal').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = Number(new FormData(form).get('amount'));
        const goal = state.goals.find((g) => g.id === form.dataset.goal);
        if (goal && amount > 0) goal.saved += amount;
        render();
      });
    });
  }
  if (id === 'bills') {
    document.querySelectorAll('.toggle-bill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bill = state.bills.find((b) => b.id === btn.dataset.bill);
        if (bill) bill.paid = !bill.paid;
        render();
      });
    });
  }
}

const monthSelect = document.getElementById('month-select');
MONTHS.forEach((m) => {
  const opt = document.createElement('option');
  opt.value = m.value;
  opt.textContent = m.label;
  monthSelect.appendChild(opt);
});
monthSelect.value = state.month;
monthSelect.addEventListener('change', () => {
  state.month = monthSelect.value;
  state.filterCat = 'Semua';
  state.filterQ = '';
  render();
});

window.addEventListener('hashchange', render);
render();
