// Renders lesson infographics to HTML/SVG strings (content is written by us — trusted, may contain <b>).
const n = (v) => {
  if (typeof v !== 'number') return v == null ? '' : String(v);
  const s = Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: 2 });
  return v < 0 ? '(' + s + ')' : s;
};
const esc = (s) => String(s).replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TONES = { navy: '#0E2340', gold: '#E8B547', teal: '#0F8B8D', green: '#1E8A4C', red: '#C2410C', blue: '#2563EB', purple: '#7C3AED', gray: '#64748B' };
const tone = (c) => TONES[c] || c || TONES.navy;
const head = (b) => (b.title ? `<div class="vz-h">${b.title}</div>` : '') + (b.sub ? `<div class="vz-sub">${b.sub}</div>` : '');
const note = (b) => (b.note ? `<div class="vz-note">💡 ${b.note}</div>` : '');

const R = {
  // A = L + C style equation
  eq(b) {
    const parts = b.parts.map((p) => typeof p === 'string'
      ? `<div class="vz-op">${p}</div>`
      : `<div class="vz-eqb" style="--c:${tone(p.c)}"><div class="t">${p.t}</div>${p.s ? `<div class="s">${p.s}</div>` : ''}${p.v != null ? `<div class="v en">${n(p.v)}</div>` : ''}</div>`).join('');
    return head(b) + `<div class="vz-eq">${parts}</div>` + note(b);
  },
  // horizontal process with arrows
  flow(b) {
    const s = b.steps.map((x, i) => `<div class="vz-step" style="--c:${tone(x.c)}"><div class="i">${x.i || i + 1}</div><div class="t">${x.t}</div>${x.d ? `<div class="d">${x.d}</div>` : ''}</div>`).join('<div class="vz-arr" aria-hidden="true">➜</div>');
    return head(b) + `<div class="vz-flow">${s}</div>` + note(b);
  },
  // grid of info cards
  cards(b) {
    const s = b.items.map((x) => `<div class="vz-card" style="--c:${tone(x.c)}">${x.i ? `<div class="i">${x.i}</div>` : ''}<div class="t">${x.t}</div>${x.d ? `<div class="d">${x.d}</div>` : ''}${x.e ? `<div class="e">${x.e}</div>` : ''}</div>`).join('');
    return head(b) + `<div class="vz-cards" style="--min:${b.min || 200}px">${s}</div>` + note(b);
  },
  // big formula / number tiles
  stat(b) {
    const s = b.items.map((x) => `<div class="vz-stat" style="--c:${tone(x.c)}"><div class="t">${x.t}</div><div class="f">${x.f}</div>${x.e ? `<div class="e">${x.e}</div>` : ''}</div>`).join('');
    return head(b) + `<div class="vz-stats">${s}</div>` + note(b);
  },
  // two-column comparison
  vs(b) {
    const col = (x) => `<div class="vz-vsc" style="--c:${tone(x.c)}"><div class="t">${x.t}</div><ul>${x.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
    return head(b) + `<div class="vz-vs">${col(b.a)}<div class="vz-vsm">VS</div>${col(b.b)}</div>` + note(b);
  },
  // table with Dr / Cr / + / − chips
  grid(b) {
    const chip = (c) => {
      const t = String(c);
      if (t === 'Dr' || t === 'Cr') return `<span class="vz-chip ${t.toLowerCase()}">${t}</span>`;
      if (/^\+/.test(t)) return `<span class="vz-chip up">${t}</span>`;
      if (/^[−-]\s?\d/.test(t) || t === '−') return `<span class="vz-chip dn">${t}</span>`;
      return t;
    };
    return head(b) + `<div class="tbl vz-grid"><table><thead><tr>${b.head.map((h, i) => `<th${i ? ` class="${(b.align && b.align[i]) || 'c'}"` : ''}>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => `<td${i ? ` class="${(b.align && b.align[i]) || 'c'}"` : ''}>${chip(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` + note(b);
  },
  // financial statement layout: lines [label, col1, col2, flags]  flags: b bold, h heading, i indent, u rule above, uu double rule, m muted
  stmt(b) {
    const cols = b.cols || 2;
    const rows = b.lines.map(([l, a, c, f = '']) => {
      const cls = [f.includes('h') && 'h', f.includes('b') && 'b', f.includes('i') && 'i', f.includes('m') && 'm'].filter(Boolean).join(' ');
      const td = (v, k) => `<td class="r en${f.includes('uu') && k === cols ? ' uu' : f.includes('u') && v !== '' && v != null ? ' u' : ''}">${n(v)}</td>`;
      return `<tr class="${cls}"><td class="lab">${l}</td>${cols >= 1 ? td(a, 1) : ''}${cols >= 2 ? td(c, 2) : ''}</tr>`;
    }).join('');
    const th = b.colHead ? `<tr class="ch"><td></td>${b.colHead.map((h) => `<td class="r">${h}</td>`).join('')}</tr>` : '';
    return `<div class="vz-paper stmt"><div class="vz-ph"><div class="co">${b.co || 'PM Computer Co., Ltd.'}</div><div class="tt">${b.title}</div>${b.sub ? `<div class="st">${b.sub}</div>` : ''}</div><table class="vz-stmt">${th}${rows}</table></div>` + note(b);
  },
  // sample business document (invoice, credit note, statement, receipt, cheque…)
  doc(b) {
    const t = tone(b.c || 'navy');
    const party = (x, lab) => x ? `<div class="pt"><div class="lab">${lab}</div>${x.map((l, i) => `<div${i ? '' : ' class="nm"'}>${l}</div>`).join('')}</div>` : '';
    const meta = b.meta ? `<div class="meta">${b.meta.map(([k, v]) => `<div><span>${k}</span><b class="en">${v}</b></div>`).join('')}</div>` : '';
    const table = b.cols ? `<table class="vz-dt"><thead><tr>${b.cols.map((c, i) => `<th${i && i >= b.cols.length - (b.numCols || 2) ? ' class="r"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => `<td${i && i >= b.cols.length - (b.numCols || 2) ? ' class="r en"' : ''}>${n(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    const tot = b.totals ? `<div class="tot">${b.totals.map(([k, v, f]) => `<div class="${f || ''}"><span>${k}</span><b class="en">${n(v)}</b></div>`).join('')}</div>` : '';
    const stamp = b.stamp ? `<div class="stamp" style="--c:${tone(b.stampC || 'red')}">${b.stamp}</div>` : '';
    return head(b) + `<div class="vz-paper doc" style="--c:${t}"><div class="dh"><div><div class="logo2">PM</div><div class="from">${(b.from || ['PM Computer Co., Ltd.', 'ဗိုလ်ချုပ်လမ်း၊ ဆန်ဆိုင်း၊ တာချီလိတ်']).map((l, i) => `<div${i ? '' : ' class="nm"'}>${l}</div>`).join('')}</div></div><div class="kind en">${b.kind}</div></div><div class="dp">${party(b.to, b.toLab || 'To')}${meta}</div>${table}${tot}${b.foot ? `<div class="foot">${b.foot}</div>` : ''}${stamp}</div>` + note(b);
  },
  // SVG bar / line chart
  chart(b) {
    const W = 640, H = 310, L = 64, Rr = 16, T = 40, B = 52;
    const all = b.series.flatMap((s) => s.v);
    const max = Math.max(...all, 0), min = Math.min(...all, 0);
    const span = (max - min) || 1;
    const step = Math.pow(10, Math.floor(Math.log10(span))) * (span / Math.pow(10, Math.floor(Math.log10(span))) > 5 ? 2 : 1);
    const top = Math.ceil(max / step) * step, bot = Math.floor(min / step) * step;
    const y = (v) => T + (top - v) * (H - T - B) / ((top - bot) || 1);
    const cw = (W - L - Rr) / b.labels.length;
    let g = '';
    for (let v = bot; v <= top + 1e-9; v += step) g += `<line x1="${L}" x2="${W - Rr}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${L - 8}" y="${y(v) + 4}" class="ax" text-anchor="end">${n(+v.toFixed(2))}</text>`;
    let body = '';
    if (b.kind === 'line') {
      b.series.forEach((s, si) => {
        const pts = s.v.map((v, i) => [L + cw * i + cw / 2, y(v)]);
        body += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${tone(s.c)}" stroke-width="3" stroke-linejoin="round"/>`;
        body += pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#fff" stroke="${tone(s.c)}" stroke-width="3"/><text x="${p[0]}" y="${(() => { const others = b.series.filter((o, oi) => oi !== si).map((o) => o.v[i]); const below = others.some((ov) => ov > s.v[i] || (ov === s.v[i] && si % 2)); return below && p[1] + 22 < H - B - 4 ? p[1] + 22 : p[1] - 10; })()}" class="vl" text-anchor="middle" fill="${tone(s.c)}">${n(s.v[i])}</text>`).join('');
      });
    } else {
      const k = b.series.length, bw = Math.min(56, (cw * 0.7) / k);
      b.series.forEach((s, si) => s.v.forEach((v, i) => {
        const x = L + cw * i + cw / 2 - (bw * k) / 2 + si * bw, y0 = y(0), y1 = y(v);
        const c = s.cs ? tone(s.cs[i]) : tone(s.c);
        body += `<rect x="${x + 2}" y="${Math.min(y0, y1)}" width="${bw - 4}" height="${Math.max(1, Math.abs(y1 - y0))}" rx="4" fill="${c}"/><text x="${x + bw / 2}" y="${v >= 0 ? y1 - 6 : y1 + 16}" class="vl" text-anchor="middle">${n(v)}</text>`;
      }));
    }
    const xl = b.labels.map((l, i) => `<text x="${L + cw * i + cw / 2}" y="${H - B + 22}" class="ax" text-anchor="middle">${esc(l)}</text>`).join('');
    const zero = bot < 0 ? `<line x1="${L}" x2="${W - Rr}" y1="${y(0)}" y2="${y(0)}" stroke="#0E2340" stroke-width="1.5"/>` : '';
    const leg = b.series.length > 1 || b.series[0].n ? `<div class="vz-leg">${b.series.map((s) => `<span><i style="background:${tone(s.c)}"></i>${s.n || ''}</span>`).join('')}</div>` : '';
    return head(b) + `<figure class="vz-chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((b.title || '').replace(/<[^>]+>/g, ''))}">${g}${zero}${body}${xl}${b.unit ? `<text x="6" y="16" class="ax">${esc(b.unit)}</text>` : ''}</svg>${leg}</figure>` + note(b);
  },
  // circular cycle (SVG ring + numbered legend)
  cycle(b) {
    const N = b.steps.length, cx = 170, cy = 170, r = 120;
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#DDE3EA" stroke-width="14"/>`;
    b.steps.forEach((x, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / N, a2 = -Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / N;
      const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
      const ax = cx + r * Math.cos(a2), ay = cy + r * Math.sin(a2), rot = (a2 * 180) / Math.PI + 90;
      s += `<path d="M -7 -6 L 7 0 L -7 6 Z" transform="translate(${ax} ${ay}) rotate(${rot - 90})" fill="#E8B547"/>`;
      s += `<circle cx="${px}" cy="${py}" r="26" fill="${tone(x.c || 'navy')}"/><text x="${px}" y="${py + 6}" text-anchor="middle" class="cn">${i + 1}</text>`;
    });
    s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="cc">${esc(b.center || '')}</text>${b.center2 ? `<text x="${cx}" y="${cy + 20}" text-anchor="middle" class="cc2">${esc(b.center2)}</text>` : ''}`;
    const list = `<ol class="vz-cyl">${b.steps.map((x) => `<li style="--c:${tone(x.c || 'navy')}"><b>${x.t}</b>${x.d ? ` — ${x.d}` : ''}</li>`).join('')}</ol>`;
    return head(b) + `<div class="vz-cycle"><svg viewBox="0 0 340 340" role="img" aria-label="cycle">${s}</svg>${list}</div>` + note(b);
  },
  // simple ledger (T-account) set — nicer than plain
  tacc(b) {
    const one = (a) => `<div class="vz-t"><div class="nm">${a.name}</div><div class="sides"><div><div class="sd">Dr</div>${a.dr.map((x) => `<div class="ln"><span>${x[0]}</span><b class="en">${n(x[1])}</b></div>`).join('')}</div><div><div class="sd">Cr</div>${a.cr.map((x) => `<div class="ln"><span>${x[0]}</span><b class="en">${n(x[1])}</b></div>`).join('')}</div></div></div>`;
    return head(b) + `<div class="vz-ts">${b.accounts.map(one).join('')}</div>` + note(b);
  }
};

module.exports = function render(blocks) {
  return blocks.map((b) => {
    const f = R[b.type];
    if (!f) throw new Error('Unknown visual type ' + b.type);
    return `<div class="vz vzb-${b.type}${b.wide ? ' wide' : ''}">${f(b)}</div>`;
  }).join('');
};
