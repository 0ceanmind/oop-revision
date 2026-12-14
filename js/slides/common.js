import { esc } from '../util.js';

// A week opener: the week is a world, its topics orbit it in pseudo-3D.
export function opener({ ch, wk, title, keys, src, name }) {
  return {
    ch, src, name: name || title.replace(/<[^>]+>/g, ''), cls: 'opener',
    html: `<div class="opw">
        <div class="opt">
          <h1 class="big">${title}</h1>
          <div class="wk" data-s="0" data-fx="left" style="transition-delay:.2s">${wk}</div>
          <p class="opn" data-s="0" style="transition-delay:.35s">${keys.length} ideas orbit this week. Press the right arrow to land on the first one.</p>
        </div>
        <div class="sys" data-free>
          <div class="halo"></div><div class="planet"></div>
          <svg class="ring" viewBox="0 0 860 860"><ellipse cx="430" cy="430" rx="400" ry="132"/></svg>
          ${keys.map((k) => `<span class="moon">${esc(k)}</span>`).join('')}
        </div>
      </div>`,
    steps: 0,
    mount(el) {
      const moons = [...el.querySelectorAll('.moon')];
      const n = moons.length;
      let t = 0;
      this.tick = () => {
        t += 0.0032;
        moons.forEach((m, i) => {
          const a = t * 6.283 + (i / n) * 6.283;
          const x = Math.cos(a) * 400, y = Math.sin(a) * 132, z = Math.sin(a);
          m.style.transform = `translate(${430 + x}px, ${430 + y}px) translate(-50%, -50%) scale(${0.78 + (z + 1) * 0.16})`;
          m.style.opacity = 0.45 + (z + 1) * 0.275;
          m.style.zIndex = z > 0 ? 3 : 1;
        });
      };
      window.gsap.ticker.add(this.tick);
      window.gsap.from(el.querySelector('.planet'), { scale: 0.3, opacity: 0, duration: 1.6, ease: 'expo.out' });
      window.gsap.from(moons, { opacity: 0, duration: 1.2, stagger: 0.08, delay: 0.4 });
    },
    unmount() { window.gsap.ticker.remove(this.tick); },
  };
}

export function compare({ ch, src, name, title, lede, left, right }) {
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
