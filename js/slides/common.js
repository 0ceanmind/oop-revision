import { esc } from '../util.js';

export function opener({ ch, wk, title, keys, src, name }) {
  return {
    ch, src, name: name || title.replace(/<[^>]+>/g, ''), cls: 'opener',
    html: `<h1 class="big" data-s="0">${title}</h1>
      <div class="wk" data-s="0" data-fx="left" style="transition-delay:.15s">${wk}</div>
      <div class="keys">${keys.map((k, i) => `<span data-s="0" style="transition-delay:${0.25 + i * 0.07}s">${esc(k)}</span>`).join('')}</div>`,
    steps: 0,
  };
}

export function compare({ ch, src, name, title, lede, left, right, lcode, rcode }) {
  const li = (items, base) => items.map((t, i) => `<li data-s="${base + i}" data-fx="left">${t}</li>`).join('');
  return {
    ch, src, name,
    html: `<h2 class="t">${title}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}
      <div class="body"><div class="cmp">
        <div class="panel left" data-s="1" data-fx="left"><h3>${left[0]}</h3><ul>${li(left[1], 2)}</ul></div>
        <div class="panel right" data-s="${2 + left[1].length}" data-fx="right"><h3>${right[0]}</h3><ul>${li(right[1], 3 + left[1].length)}</ul></div>
      </div></div>`,
  };
}

export function facts({ ch, src, name, title, lede, items, cols = 2 }) {
  return {
    ch, src, name,
    html: `<h2 class="t">${title}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}
      <div class="body"><div class="facts" style="grid-template-columns:repeat(${cols},1fr)">
        ${items.map((t, i) => `<div class="fact panel" data-s="${i + 1}"><span class="mk">${t[0]}</span><p>${t[1]}</p></div>`).join('')}
      </div></div>`,
  };
}
