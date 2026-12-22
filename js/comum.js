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
