// main.js — the deal finder's behaviour: search, filters, sorting and the
// hash routes for the list and the single-deal page. Renders into #app.

import { DEALS, CATEGORIES, STORES, CHECKED_DAY } from './data.js';
import { dealCard, dealDetail, discountPercent } from './views.js';

const state = {
  query: '',
  category: 'All',
  store: 'All',
  minDiscount: 0,
  signal: 'All',
  sort: 'best',
};

const SIGNAL_ORDER = { 'new-low': 0, strong: 1, routine: 2 };

function filteredDeals() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((deal) => {
    if (state.category !== 'All' && deal.category !== state.category) return false;
    if (state.store !== 'All' && deal.store !== state.store) return false;
    if (state.signal !== 'All' && deal.signal !== state.signal) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    if (q && !(deal.name + ' ' + deal.store + ' ' + deal.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    best: (a, b) => SIGNAL_ORDER[a.signal] - SIGNAL_ORDER[b.signal] || discountPercent(b) - discountPercent(a),
    discount: (a, b) => discountPercent(b) - discountPercent(a),
    priceLow: (a, b) => a.sale - b.sale,
    priceHigh: (a, b) => b.sale - a.sale,
    name: (a, b) => a.name.localeCompare(b.name),
  }[state.sort];
  return list.sort(by);
}

function option(value, current, label) {
  return '<option value="' + value + '"' + (value === current ? ' selected' : '') + '>' + label + '</option>';
}

function controlsHtml(count) {
  const cats = ['All', ...CATEGORIES].map((c) => option(c, state.category, c === 'All' ? 'All categories' : c)).join('');
  const stores = ['All', ...STORES].map((s) => option(s, state.store, s === 'All' ? 'All stores' : s)).join('');
  const discounts = [[0, 'Any discount'], [25, '25% off or more'], [40, '40% off or more'], [50, '50% off or more']]
    .map(([v, l]) => option(String(v), String(state.minDiscount), l)).join('');
  const signals = [['All', 'Any verdict'], ['new-low', 'New lows only'], ['strong', 'Strong deals only'], ['routine', 'Routine only']]
    .map(([v, l]) => option(v, state.signal, l)).join('');
  const sorts = [['best', 'Best deals first'], ['discount', 'Biggest discount'], ['priceLow', 'Lowest price'], ['priceHigh', 'Highest price'], ['name', 'Name A\u2013Z']]
    .map(([v, l]) => option(v, state.sort, l)).join('');
  return (
    '<div class="controls">' +
    '<label class="search">Search <input id="q" type="search" placeholder="TV, headphones, Apple\u2026" value="' + state.query.replace(/"/g, '&quot;') + '"></label>' +
    '<label>Category <select id="category">' + cats + '</select></label>' +
    '<label>Store <select id="store">' + stores + '</select></label>' +
    '<label>Discount <select id="minDiscount">' + discounts + '</select></label>' +
    '<label>Verdict <select id="signal">' + signals + '</select></label>' +
    '<label>Sort <select id="sort">' + sorts + '</select></label>' +
    '</div>' +
    '<p class="count">' + count + ' of ' + DEALS.length + ' deals</p>'
  );
}

function listHtml() {
  const list = filteredDeals();
  const cards = list.length
    ? list.map(dealCard).join('')
    : '<p class="empty">Nothing matches those filters. Clear the search or widen a filter.</p>';
  return (
    '<section class="hero">' +
    '<h2>Every deal checked today, with an honest verdict.</h2>' +
    '<p>34 real Black Friday deals from Best Buy, Walmart, Target and Amazon. ' +
    'Each one shows its sale price, its usual price, the store link, when it was ' +
    'checked and whether it is really a deal \u2014 a new low, a strong price, or ' +
    'a routine sale. Best Buy lists a \u201ccomparable value\u201d, not a proven ' +
    'earlier price, so judge those by the sale price.</p>' +
    '</section>' +
    controlsHtml(list.length) +
    '<div class="grid">' + cards + '</div>' +
    '<section class="method">' +
    '<h2>How the deals were checked</h2>' +
    '<p>Every price on this page was read on ' + CHECKED_DAY + ', on the store\u2019s ' +
    'own product or search page, or in a deals roundup that names the store. The ' +
    'source is named on each card. Nothing here is invented, and nothing is a ' +
    'price from an earlier sale. Prices move fast in this sale \u2014 check the ' +
    'store page before you pay.</p>' +
    '</section>'
  );
}

function render() {
  const app = document.getElementById('app');
  const hash = window.location.hash || '#/';
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    app.innerHTML = deal ? dealDetail(deal) : '<p class="empty">No such deal. <a href="#/">Back to all deals</a>.</p>';
  } else {
    app.innerHTML = listHtml();
    bindControls();
  }
  window.scrollTo(0, 0);
}

function bindControls() {
  const q = document.getElementById('q');
  const category = document.getElementById('category');
  const store = document.getElementById('store');
  const minDiscount = document.getElementById('minDiscount');
  const signal = document.getElementById('signal');
  const sort = document.getElementById('sort');
  q.addEventListener('input', () => { state.query = q.value; rerenderList(); });
  category.addEventListener('change', () => { state.category = category.value; render(); });
  store.addEventListener('change', () => { state.store = store.value; render(); });
  minDiscount.addEventListener('change', () => { state.minDiscount = Number(minDiscount.value); render(); });
  signal.addEventListener('change', () => { state.signal = signal.value; render(); });
  sort.addEventListener('change', () => { state.sort = sort.value; render(); });
}

function rerenderList() {
  const list = filteredDeals();
  const grid = document.querySelector('.grid');
  const count = document.querySelector('.count');
  if (grid) grid.innerHTML = list.length ? list.map(dealCard).join('') : '<p class="empty">Nothing matches those filters. Clear the search or widen a filter.</p>';
  if (count) count.textContent = list.length + ' of ' + DEALS.length + ' deals';
}

window.addEventListener('hashchange', render);
render();
