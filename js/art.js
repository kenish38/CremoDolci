/* Ilustrações provisórias em SVG. Trocar por fotos reais quando o cliente enviar. */
const tom = (hex, k) => '#' + [1, 3, 5].map(i => {
  const v = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, '0');
}).join('');

const bola = (x, y, s, cor, pintas) => `<g transform="translate(${x} ${y}) scale(${s})">${bolaCrua(cor, pintas)}</g>`;
function bolaCrua(cor, pintas) {
  const p = pintas ? [[-24, -22], [4, -36], [25, -12], [-6, -8], [-34, -2], [14, 8], [-14, 12], [36, 6]]
    .map(([a, b], i) => `<rect x="${a}" y="${b}" width="8" height="4.5" rx="2" fill="${pintas}" transform="rotate(${i * 47} ${a} ${b})"/>`).join('') : '';
  return `<path d="M-50 2A50 50 0 0 1 50 2C61 6 57 21 45 18C42 29 28 29 24 20C18 31 4 31 0 21C-5 31-18 31-24 20C-28 29-42 29-45 18C-57 21-61 6-50 2Z" fill="${cor}"/>
  <path d="M50 2C61 6 57 21 45 18C42 29 28 29 24 20C18 31 4 31 0 21C22 16 38 2 40-30A50 50 0 0 1 50 2Z" fill="${tom(cor, -.13)}"/>
  <path d="M-36-10A38 38 0 0 1-12-36" fill="none" stroke="${tom(cor, .5)}" stroke-width="7" stroke-linecap="round"/>${p}`;
}
const cone = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path id="" d="M-45 0H45L6 145Q0 156-6 145Z" fill="#e5a65a"/><path d="M-45 0H45L6 145Q0 156-6 145Z" fill="url(#waffle)"/><path d="M12 0H45L6 145Q3 151 0 152Z" fill="#a85a1c" opacity=".2"/></g>`.replace(' id=""', '');
const cereja = (x, y) => `<path d="M${x} ${y - 8}q4-18 18-22" fill="none" stroke="#5c7a35" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="10" fill="#c4163a"/><circle cx="${x - 3}" cy="${y - 4}" r="2.5" fill="#fff" opacity=".7"/>`;
const morango = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-13-8Q0-16 13-8Q13 10 0 18Q-13 10-13-8Z" fill="#d92b3f"/><path d="M-10-9L0-5 10-9 4-14H-4Z" fill="#5c8a3a"/><g fill="#ffd9a0"><circle cx="-5" cy="0" r="1.4"/><circle cx="5" cy="0" r="1.4"/><circle cy="7" r="1.4"/></g></g>`;

const desenhos = {
  casquinha: c => cone(100, 92, .68) + c.map((k, i) => bola(100, 88 - i * 42, .78, k)).join(''),
  pote: c => c.map((k, i) => bola([72, 128, 100][i], [98, 98, 66][i], .72, k)).join('') + `<path d="M36 104H164L150 172Q149 180 140 180H60Q51 180 50 172Z" fill="#fff"/><path d="M40 122H160L155 146H45Z" fill="#ea5b06"/><path d="M130 104H164L150 172Q149 180 140 180H122Z" fill="#3a1c10" opacity=".08"/>`,
  taca: c => `<path d="M138 82L162 18 174 24 156 88Z" fill="#e5a65a"/>` + c.map((k, i) => bola([74, 126, 100][i], [86, 86, 56][i], .68, k)).join('') + `<path d="M62 42Q100 4 138 42Q134 58 126 50Q118 70 110 52Q100 64 92 50Q82 66 76 50Q68 56 62 42Z" fill="#4a2214"/>${cereja(100, 18)}<path d="M38 90H162Q156 144 108 150V172H92V150Q44 144 38 90Z" fill="#fff" opacity=".88"/><path d="M50 100Q58 134 84 140" fill="none" stroke="#f1dfc6" stroke-width="6" stroke-linecap="round"/><rect x="62" y="170" width="76" height="11" rx="5.5" fill="#fff"/>`,
  shake: c => `<path d="M118 70L138 8" stroke="#ea5b06" stroke-width="9" stroke-linecap="round"/><path d="M56 66H144L132 176Q131 184 122 184H78Q69 184 68 176Z" fill="#fff"/><path d="M62 74H138L127 172Q126 177 120 177H80Q74 177 73 172Z" fill="${c[0]}"/><path d="M78 90L84 158" stroke="${tom(c[0], .5)}" stroke-width="7" stroke-linecap="round"/><g fill="#fffaf0"><ellipse cx="100" cy="68" rx="46" ry="13"/><ellipse cx="98" cy="54" rx="32" ry="12"/><ellipse cx="100" cy="42" rx="18" ry="10"/></g><path d="M70 66q14 8 26-2t30 2" fill="none" stroke="${tom(c[0], -.35)}" stroke-width="4" stroke-linecap="round"/>${cereja(98, 30)}`,
  picole: c => `<g transform="rotate(12 100 100)"><rect x="91" y="130" width="18" height="56" rx="9" fill="#e8c48f"/><path d="M58 62A42 42 0 0 1 142 62V132Q142 142 132 142H68Q58 142 58 132Z" fill="${c[0]}"/><path d="M58 62A42 42 0 0 1 142 62V84Q132 98 122 86T100 88T80 88T58 86Z" fill="${c[1] || tom(c[0], -.2)}"/><path d="M76 56V72" stroke="#fff" opacity=".55" stroke-width="8" stroke-linecap="round"/></g>`,
  acai: c => `<ellipse cx="100" cy="94" rx="72" ry="30" fill="${c[0]}"/><ellipse cx="92" cy="88" rx="50" ry="17" fill="${tom(c[0], .18)}"/><g fill="#fbe6a6" stroke="#e8c765" stroke-width="2.5"><ellipse cx="60" cy="86" rx="13" ry="9"/><ellipse cx="78" cy="78" rx="13" ry="9"/><ellipse cx="98" cy="75" rx="13" ry="9"/></g><g fill="#c98a45">${[[92, 98], [104, 93], [82, 100], [112, 102], [98, 106], [74, 97], [120, 95]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.5"/>`).join('')}</g>${morango(128, 78, 20)}${morango(147, 90, 50)}<path d="M28 94Q30 172 84 178H116Q170 172 172 94Q160 124 100 124T28 94Z" fill="#fff"/><path d="M172 94Q170 172 116 178H104Q148 160 152 116Q168 108 172 94Z" fill="#3a1c10" opacity=".08"/><path d="M38 126Q100 158 162 126" stroke="#ea5b06" stroke-width="7" fill="none"/>`,
  brownie: c => `<ellipse cx="100" cy="162" rx="82" ry="18" fill="#fff"/><path d="M34 112H166V152Q166 158 160 158H40Q34 158 34 152Z" fill="#4a2214"/><path d="M34 118Q34 104 48 104H152Q166 104 166 118Z" fill="#6b3520"/>${bola(100, 88, .82, c[0])}<path d="M68 62Q100 30 132 62Q130 78 121 68Q114 92 106 70Q96 84 88 68Q76 82 68 62Z" fill="#33160c"/>`,
};
const arte = (tipo, cores) => `<svg viewBox="0 0 200 200" aria-hidden="true">${desenhos[tipo](cores)}</svg>`;
const logo = () => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#fff"/><g transform="rotate(10 50 50)">${cone(50, 48, .29)}${bola(39, 42, .29, '#f7e3b5')}${bola(61, 42, .29, '#5a2c1a')}${bola(50, 28, .31, '#e8557a')}</g></svg>`;

document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="waffle" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(38) skewX(-14)"><path d="M0 0H18M0 0V18" stroke="#b9702b" stroke-width="4"/></pattern></defs></svg>`);
document.querySelectorAll('[data-logo]').forEach(e => e.innerHTML = logo() + '<b>CremoDolci</b>');

/* Utilidades comuns às duas telas */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const reais = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const hora = d => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const dia = d => d.toLocaleDateString('pt-BR');
const haDias = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
function avisar(txt) {
  let a = $('.aviso');
  if (!a) { a = document.createElement('div'); a.className = 'aviso'; a.popover = 'manual'; a.setAttribute('role', 'status'); document.body.append(a); }
  if (a.matches(':popover-open')) a.hidePopover();
  a.textContent = txt; a.showPopover();
  clearTimeout(a.t); a.t = setTimeout(() => a.hidePopover(), 3600);
}
function fecharDialogo(d) {
  if (!d.open || d.classList.contains('saindo')) return;
  d.classList.add('saindo');
  setTimeout(() => { d.close(); d.classList.remove('saindo'); }, 210);
}
$$('dialog').forEach(d => {
  d.addEventListener('cancel', e => { e.preventDefault(); fecharDialogo(d); });
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-fechar]')) fecharDialogo(d); });
});
