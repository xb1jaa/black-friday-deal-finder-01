// views.js — turns deals into HTML. One job: render deal cards and the
// single-deal page. No data lives here; it comes in as arguments.

import { SIGNAL_LABELS } from './data.js';

export function money(amount) {
  return '$' + amount.toFixed(2).replace(/\.00$/, '');
}

export function discountPercent(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  const signalClass = 'signal-' + deal.signal;
  const compare = deal.alsoAt
    ? '<p class="compare">' + escapeHtml(deal.alsoAt) + '</p>'
    : '';
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top"><span class="signal ' + signalClass + '">' + SIGNAL_LABELS[deal.signal] + '</span>' +
    '<span class="pct">-' + pct + '%</span></div>' +
    '<h3 class="card-name"><a href="#/deal/' + deal.id + '">' + escapeHtml(deal.name) + '</a></h3>' +
    '<p class="card-store">' + escapeHtml(deal.store) + ' &middot; ' + escapeHtml(deal.category) + '</p>' +
    '<p class="card-prices"><span class="sale">' + money(deal.sale) + '</span> ' +
    '<span class="usual"><s>' + money(deal.usual) + '</s></span></p>' +
    '<p class="card-why">' + escapeHtml(deal.evidence) + '</p>' +
    compare +
    '<p class="card-checked">Checked 28 Nov 2026 &middot; ' + escapeHtml(deal.source) + '</p>' +
    '<a class="store-link" href="' + escapeAttr(deal.link) + '" target="_blank" rel="noopener">View at ' + escapeHtml(deal.store) + ' &rarr;</a>' +
    '</article>'
  );
}

export function dealDetail(deal) {
  const pct = discountPercent(deal);
  const signalClass = 'signal-' + deal.signal;
  const compare = deal.alsoAt
    ? '<p class="detail-compare">' + escapeHtml(deal.alsoAt) + '</p>'
    : '';
  return (
    '<article class="detail">' +
    '<p><a class="back" href="#/">&larr; All deals</a></p>' +
    '<span class="signal ' + signalClass + '">' + SIGNAL_LABELS[deal.signal] + '</span>' +
    '<h2>' + escapeHtml(deal.name) + '</h2>' +
    '<p class="detail-store">' + escapeHtml(deal.store) + ' &middot; ' + escapeHtml(deal.category) + '</p>' +
    '<p class="detail-prices"><span class="sale">' + money(deal.sale) + '</span> ' +
    '<span class="usual"><s>' + money(deal.usual) + '</s></span> ' +
    '<span class="pct">-' + pct + '%</span></p>' +
    '<p class="detail-save">You save ' + money(deal.usual - deal.sale) + '.</p>' +
    '<p class="detail-blurb">' + escapeHtml(deal.blurb) + '</p>' +
    '<h3>Why this is a deal</h3>' +
    '<p>' + escapeHtml(deal.evidence) + '</p>' +
    compare +
    '<h3>How it was checked</h3>' +
    '<p>Price read on ' + escapeHtml(deal.source) + ' on Sat 28 Nov 2026. ' +
    'The usual price is the store\u2019s own reference price. Best Buy lists a ' +
    '\u201ccomparable value\u201d rather than a proven earlier sale price, so judge ' +
    'those deals by the sale price itself. Prices move fast in this sale \u2014 ' +
    'check the store page before you pay.</p>' +
    '<a class="store-link big" href="' + escapeAttr(deal.link) + '" target="_blank" rel="noopener">View at ' + escapeHtml(deal.store) + ' &rarr;</a>' +
    '</article>'
  );
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function escapeAttr(text) {
  return escapeHtml(text).replace(/'/g, '&#39;');
}
