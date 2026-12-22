const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const anima = (el, quadros, op) => el.animate(quadros, { fill: 'both', ...op, duration: calmo ? 1 : op.duration, delay: calmo ? 0 : op.delay || 0 });

/* ---------- Granulado: chuvinha colorida nos momentos bons ---------- */
function granulado(x, y, n = 22) {
  if (calmo) return;
  for (let i = 0; i < n; i++) {
    const g = document.createElement('i'), a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 130;
    g.className = 'granulo'; g.style.cssText = `left:${x}px;top:${y}px;background:${['#ff5c8a', '#ffc233', '#7fd13b', '#4db8ec', '#a66bf0', '#ff7a2f'][i % 6]}`;
    document.body.append(g);
    g.animate([{ transform: 'translate(-50%,-50%) scale(0)' }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - 50}px) rotate(${a * 200}deg)`, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r + 190}px) rotate(${a * 500}deg)`, opacity: 0 }], { duration: 1000 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => g.remove();
  }
}
const meio = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* ---------- Abertura: cada sabor tem o seu mundo ---------- */
const mundo = $('#inicio'), LUGARES = [[9, 4, 1.1, -18], [78, 6, .8, 24], [88, 46, 1.25, -12], [20, 38, .8, 30], [71, 66, .75, 60], [27, 74, .7, -40]];
/* a marca abre o site e volta a cada rodada de sabores */
const MARCA = { id: 'morango', nome: 'CremoDolci', bg: '#ffb14d', tinta: '#6b1500', ings: ['morango', 'pistache', 'choco', 'limao', 'manga', 'acai'], frase: 'Gelato, açaí e sobremesas.' };
let vez = null, tocando = !calmo, relogio;
$('#sabores').innerHTML = SABORES.map((s, i) => `<button data-i="${i}" aria-pressed="false">${sabor(s.id)}<span>${s.nome}</span></button>`).join('');
function mostrar(i, de) {
  if (i === vez) return; const s = i < 0 ? MARCA : SABORES[i], primeira = vez === null; vez = i;
  const caixa = mundo.getBoundingClientRect(), [x, y] = de ? meio(de) : [caixa.left + caixa.width / 2, caixa.top + caixa.height * .55], onda = $('#onda');
  mundo.style.setProperty('--tinta-m', s.tinta); $('#topo').style.setProperty('--tinta-m', s.tinta); $('meta[name=theme-color]').content = s.bg;
  onda.style.background = s.bg;
  anima(onda, [{ clipPath: `circle(0px at ${x - caixa.left}px ${y - caixa.top}px)` }, { clipPath: `circle(${Math.hypot(caixa.width, caixa.height)}px at ${x - caixa.left}px ${y - caixa.top}px)` }], { duration: primeira ? 1 : 900, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => { if (vez === i) mundo.style.background = s.bg; };
  const nome = $('#nome'); mundo.style.setProperty('--n', Math.max(6.2, s.nome.length));
  nome.innerHTML = `<span class="sr">${i < 0 ? '' : 'Gelato de '}${s.nome}</span>` + [...s.nome].map(l => `<span class="letra" aria-hidden="true"><b>${l}</b></span>`).join('');
  $$('b', nome).forEach((l, k) => anima(l, [{ transform: 'translateY(115%) rotate(14deg)' }, { transform: 'none' }], { duration: 700, delay: 120 + k * 45, easing: 'cubic-bezier(.2,1.5,.4,1)' }));
  $$('#bolas .arte').forEach(v => anima(v, [{ transform: 'none' }, { transform: `translate(${i % 2 ? 90 : -90}%,-60%) rotate(${i % 2 ? 60 : -60}deg) scale(.4)`, opacity: 0 }], { duration: 380, easing: 'ease-in' }).onfinish = () => v.remove());
  $('#bolas').insertAdjacentHTML('beforeend', sabor(s.id));
  anima($('#bolas').lastElementChild, [{ transform: 'translateY(-90vh) scale(.85,1.2)', easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'none', offset: .55 }, { transform: 'translateY(5%) scale(1.14,.8)', offset: .68 }, { transform: 'translateY(-3%) scale(.95,1.07)', offset: .84 }, { transform: 'none' }], { duration: 850, delay: 120 });
  anima($('.cone'), [{ transform: 'none', offset: 0 }, { transform: 'none', offset: .5 }, { transform: 'translateY(5%) scale(1.03,.96)', offset: .68 }, { transform: 'none' }], { duration: 850, delay: 120 });
  $('#ings').innerHTML = LUGARES.map(([a, b, e, r], k) => `<div class="ing" style="left:${a}%;top:${b}%;--e:${e};--p:${(k % 3 + 1) * 9}"><div class="boia" style="--r:${r}deg;animation-delay:${-k * 1.3}s">${arte('i_' + (s.ings ? s.ings[k] : s.ing))}</div></div>`).join('');
  $$('.ing').forEach((g, k) => anima(g, [{ transform: `translate(${(45 - LUGARES[k][0]) * 3}px,${(45 - LUGARES[k][1]) * 3}px) scale(0) rotate(-160deg)` }, { transform: 'none' }], { duration: 900, delay: 480 + k * 50, easing: 'cubic-bezier(.2,1.4,.4,1)' }));
  $('#frase').textContent = s.frase; anima($('#frase'), [{ opacity: 0, transform: 'translateY(1rem)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 350 });
  $('#quero').textContent = i < 0 ? 'Quero um gelato' : 'Quero esse';
  $$('#sabores button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  const b = $$('#sabores button')[Math.max(0, i)]; $('#sabores').scrollTo({ left: b.offsetLeft - $('#sabores').clientWidth / 2 + b.offsetWidth / 2, behavior: primeira ? 'auto' : 'smooth' });
}
function tocar(on) {
  tocando = on; clearInterval(relogio); $('#pausa').classList.toggle('parado', !on); $('#pausa').setAttribute('aria-label', on ? 'Pausar troca automática' : 'Trocar sabores sozinho');
  if (on) relogio = setInterval(() => { if (!document.hidden && scrollY < innerHeight * .5 && !$('dialog[open]')) mostrar(vez === SABORES.length - 1 ? -1 : vez + 1); }, 4800);
}
mostrar(-1); tocar(tocando);
$('#sabores').onclick = e => { const b = e.target.closest('button'); if (b) { tocar(false); mostrar(+b.dataset.i, b); } };
$('#pausa').onclick = () => tocar(!tocando);
$('.casquinha').onclick = () => $('#quero').click();
mundo.addEventListener('pointerdown', e => { if (tocando && !e.target.closest('#pausa')) tocar(false); });
$('#quero').onclick = () => { tocar(false); abrirProduto(PRODUTOS[0], SABORES[vez]?.nome); };
let toque; mundo.addEventListener('pointerdown', e => toque = e.target.closest('.sabores') ? null : [e.clientX, e.clientY]);
mundo.addEventListener('pointerup', e => { if (!toque) return; const d = e.clientX - toque[0]; if (Math.abs(d) > 55 && Math.abs(d) > Math.abs(e.clientY - toque[1])) { tocar(false); mostrar(d < 0 ? (vez + 1) % SABORES.length : vez > 0 ? vez - 1 : SABORES.length - 1); } });
if (!calmo) mundo.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { $('#palco').style.setProperty('--mx', e.clientX / innerWidth - .5); $('#palco').style.setProperty('--my', e.clientY / innerHeight - .5); } });
const rolou = () => $('#topo').classList.toggle('solto', $('.corpo').getBoundingClientRect().top < 74);
addEventListener('scroll', rolou, { passive: true }); rolou();

/* ---------- Funcionamento ---------- */
const agora = new Date(), hoje = HORARIOS[agora.getDay()], aberta = hoje && agora.getHours() >= hoje[0] && agora.getHours() < hoje[1];
$('#situacao').textContent = aberta ? `Aberto agora, até ${hoje[1]}h` : 'Fechado agora';
$('#situacao').classList.toggle('aberto', !!aberta);
$('#horarios').innerHTML = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'].map((d, i) => { const c = i === agora.getDay() ? 'class="hoje"' : ''; return `<dt ${c}>${d}</dt><dd ${c}>${HORARIOS[i] ? HORARIOS[i].map(h => h + 'h').join(' às ') : 'Fechado'}</dd>`; }).join('');
$('#compartilhar').onclick = async () => {
  try { if (navigator.share) await navigator.share({ title: 'CremoDolci', url: location.href }); else { await navigator.clipboard.writeText(location.href); avisar('Link do cardápio copiado'); } }
  catch (e) { if (e.name !== 'AbortError') avisar('Não foi possível compartilhar neste navegador'); }
};

/* ---------- Cardápio ---------- */
const limpa = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), junta = s => limpa(s).replace(/[^a-z0-9]/g, '');
const APELIDOS = { gelatos: 'sorvete sorvetes gelato casquinha cone bola pote', acai: 'acai tigela', tacas: 'sobremesa sundae taca bolo doce sorvete', shakes: 'milkshake shake batido', picoles: 'picole palito sorvete' };
const palheiro = p => `${p.nome} ${APELIDOS[p.cat]} ${p.grupos.some(g => g.startsWith('sabor')) ? SABORES.map(s => s.nome).join(' ') : ''}`;
function distancia(a, b) {
  let l = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(l[j] + 1, n[j - 1] + 1, l[j - 1] + (a[i - 1] !== b[j - 1])); l = n; }
  return l[b.length];
}
/* primeiro procura igual; se não achar, aceita erro de digitação */
function procurar(q) {
  if (!junta(q)) return PRODUTOS;
  const igual = PRODUTOS.filter(p => junta(palheiro(p)).includes(junta(q))); if (igual.length) return igual;
  const ts = limpa(q).split(/[^a-z0-9]+/).filter(t => t.length > 2);
  return ts.length ? PRODUTOS.filter(p => { const ps = limpa(palheiro(p)).split(/[^a-z0-9]+/); return ts.every(t => ps.some(w => distancia(t, w) <= (t.length > 6 ? 2 : t.length > 3 ? 1 : 0))); }) : [];
}
const cats = [...CATEGORIAS].sort((a, b) => a.posicao - b.posicao);
let olheiro;
$('#cats').innerHTML = cats.map(c => `<a href="#cat-${c.id}" style="--f:${c.fundo}">${foto(c)}<span>${c.nome}</span></a>`).join('');
function listar(q = '') {
  const t = q.trim(), achados = procurar(q), direto = c => t && achados.some(p => p.cat === c.id && junta(p.nome).includes(junta(t))) ? 0 : 1;
  $('#lista').innerHTML = [...cats].sort((a, b) => direto(a) - direto(b)).map(c => {
    const ps = achados.filter(p => p.cat === c.id);
    return ps.length ? `<section class="cat" id="cat-${c.id}"><h3>${c.nome}</h3><ul class="produtos n${Math.min(ps.length, 3)}">${ps.map(p => `<li class="prod ${p.pausa ? 'fora' : ''}" style="--f:${p.fundo}"><div class="prod-foto">${foto(p)}</div><div class="prod-texto"><h4><button data-ver="${p.id}" ${p.pausa ? 'disabled' : ''}>${p.nome}</button></h4><p>${p.desc}</p><strong class="num">${p.pausa ? 'Volta amanhã' : reais(p.preco)}</strong></div>${p.pausa ? '' : `<button class="mais" data-${p.grupos.length ? 'ver' : 'add'}="${p.id}" aria-label="Adicionar ${p.nome}"></button>`}</li>`).join('')}</ul></section>` : '';
  }).join('') || `<p class="vazio">Hoje não tem “${esc(q)}”. Que tal outro?<br><button class="btn" data-tudo>Ver o cardápio todo</button></p>`;
  $('#cats').hidden = !!t;
  olheiro?.disconnect();
  olheiro = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('#cats a').forEach(a => { const on = a.hash === '#' + e.target.id; a.toggleAttribute('aria-current', on); if (on) $('#cats').scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' }); });
  }), { rootMargin: '-25% 0px -65%' });
  $$('.cat').forEach(s => olheiro.observe(s));
}
listar();
$('#busca').oninput = e => { listar(e.target.value); const y = e.target.getBoundingClientRect().top; if (y > 160) scrollBy({ top: y - 90 }); };
$('#lista').onclick = e => {
  const v = e.target.closest('[data-ver]'), a = e.target.closest('[data-add]'), acha = id => PRODUTOS.find(p => p.id == id);
  if (e.target.closest('[data-tudo]')) { $('#busca').value = ''; listar(); }
  if (v) abrirProduto(acha(v.dataset.ver));
  if (a) { const p = acha(a.dataset.add); por({ nome: p.nome, extra: '', preco: p.preco, img: p.img, fundo: p.fundo, qtd: 1 }); voar($('.arte', a.closest('.prod'))); a.classList.add('foi'); setTimeout(() => a.classList.remove('foi'), 1200); }
};

/* depois de adicionar, a barra pula para mostrar onde o pedido foi parar */
function chamarSacola() {
  const v = $('#ver-sacola'); granulado(...meio(v), 26);
  anima(v, [{ transform: 'none' }, { transform: 'translateY(-22px) scale(1.08)' }, { transform: 'none' }, { transform: 'translateY(-9px) scale(1.03)' }, { transform: 'none' }], { duration: 900, easing: 'ease-out' });
}
/* a foto do produto pula para a sacola */
function voar(img) {
  const alvo = $('#ver-sacola'), a = img.getBoundingClientRect(), [x, y] = meio(alvo);
  granulado(...meio(img)); if (calmo) return;
  const c = img.cloneNode(true); c.setAttribute('class', 'arte voa'); c.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.append(c);
  const dx = x - a.left - a.width / 2, dy = y - a.top - a.height / 2;
  c.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${Math.min(0, dy) * .6 - 90}px) scale(.7) rotate(120deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.08) rotate(340deg)`, opacity: .6 }], { duration: 750, easing: 'cubic-bezier(.4,0,.5,1)' }).onfinish = () => { c.remove(); alvo.animate([{ transform: 'none' }, { transform: 'scale(1.18)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' }); };
}

/* ---------- Produto e complementos ---------- */
function abrirProduto(p, ja) {
  const d = $('#produto'), esc_ = p.grupos.map(() => new Set()); let qtd = 1, pronto = false;
  if (ja && p.grupos.length) esc_[0].add(GRUPOS[p.grupos[0]].opcoes.findIndex(o => o.nome === ja));
  d.innerHTML = `<div class="det-arte" style="--f:${p.fundo}">${foto(p)}<button class="fechar" data-fechar aria-label="Fechar">×</button></div>
  <div class="det"><div><h2 id="produto-nome">${p.nome}</h2><p>${p.desc}</p></div>${p.grupos.map((g, i) => { const G = GRUPOS[g]; return `<fieldset class="grupo" data-g="${i}"><legend>${G.nome}<span></span></legend><div class="opcoes ${G.nome.startsWith('Sabor') ? 'com-foto' : ''}">${G.opcoes.map((o, j) => `<button type="button" aria-pressed="false" data-o="${j}" ${o.pausado ? 'disabled' : ''}>${G.nome.startsWith('Sabor') ? sabor(SABORES[j].id) : ''}${o.nome}${o.pausado ? ' (em falta)' : o.preco ? ` +${reais(o.preco)}` : ''}</button>`).join('')}</div></fieldset>`; }).join('')}</div>
  <div class="det-pe"><div class="passo"><button data-q="-1" aria-label="Diminuir">−</button><b class="num" aria-live="polite">1</b><button data-q="1" aria-label="Aumentar">+</button></div><button class="btn"></button></div>`;
  const escolhas = () => p.grupos.flatMap((g, i) => [...esc_[i]].map(j => GRUPOS[g].opcoes[j]));
  const atualizar = () => {
    let falta = '';
    p.grupos.forEach((g, i) => {
      const G = GRUPOS[g], n = esc_[i].size, f = $(`[data-g="${i}"]`, d);
      $('legend span', f).textContent = n ? `${n} de ${G.max}` : G.min ? `Obrigatório, até ${G.max}` : `Opcional, até ${G.max}`;
      $$('[data-o]', f).forEach(b => b.setAttribute('aria-pressed', esc_[i].has(+b.dataset.o)));
      if (n < G.min) falta = G.nome.toLowerCase();
    });
    $('.passo b', d).textContent = qtd;
    const b = $('.det-pe .btn', d); b.classList.toggle('espera', !!falta);
    b.textContent = falta ? `Escolha ${falta === 'sabor' ? 'o sabor' : 'os sabores'}` : `Adicionar · ${reais((p.preco + escolhas().reduce((s, o) => s + o.preco, 0)) * qtd)}`;
  };
  d.onclick = e => {
    const o = e.target.closest('[data-o]'), q = e.target.closest('[data-q]');
    if (pronto) return;
    if (o) {
      const i = +o.closest('[data-g]').dataset.g, G = GRUPOS[p.grupos[i]], s = esc_[i], j = +o.dataset.o;
      if (s.has(j)) s.delete(j); else { if (s.size >= G.max) { if (G.max > 1) return avisar(`O limite aqui é ${G.max}. Tire um para trocar.`); s.clear(); } s.add(j); if (G.nome.startsWith('Sabor')) { const cor = SABORES[j].bg; $('.det-arte', d).style.setProperty('--f', cor); anima($('.det-arte .arte', d), [{ transform: 'none' }, { transform: 'translateY(-14px) rotate(-7deg) scale(1.06)' }, { transform: 'none' }], { duration: 450, easing: 'ease-out' }); } }
      atualizar();
    } else if (q) { qtd = Math.max(1, qtd + +q.dataset.q); atualizar(); }
    else if (e.target.closest('.det-pe .espera')) {
      const g = $$('.grupo', d).find((_, i) => esc_[i].size < GRUPOS[p.grupos[i]].min);
      g.scrollIntoView({ block: 'center', behavior: calmo ? 'auto' : 'smooth' });
      $$('.opcoes button', g).forEach((b, i) => anima(b, [{ transform: 'none' }, { transform: 'translateY(-12px) scale(1.06)' }, { transform: 'none' }], { duration: 420, delay: 200 + i * 55, easing: 'ease-out' }));
    }
    else if (e.target.closest('.det-pe .btn')) {
      pronto = true;
      por({ nome: p.nome, extra: escolhas().map(x => x.nome).join(', '), preco: p.preco + escolhas().reduce((s, x) => s + x.preco, 0), img: p.img, fundo: p.fundo, qtd });
      granulado(...meio($('.det-arte .arte', d)));
      e.target.classList.add('feito'); e.target.textContent = 'Já é seu!';
      setTimeout(() => { fecharDialogo(d); setTimeout(chamarSacola, 260); }, 750);
    }
  };
  atualizar(); abrir(d); d.scrollTop = 0;
}

/* ---------- Sacola e checkout ---------- */
let itens = []; try { itens = JSON.parse(sessionStorage.sacola || '[]'); } catch { /* sem armazenamento, a sacola vive só nesta página */ }
/* o botão voltar do celular fecha a janela, em vez de sair do site */
function abrir(d) { d.showModal(); try { history.pushState({ janela: 1 }, ''); } catch { /* segue sem histórico */ } }
$$('dialog').forEach(d => d.addEventListener('close', () => { if (history.state?.janela) history.back(); }));
addEventListener('popstate', () => {
  const d = $('dialog[open]:not(.saindo)'); if (!d) return;
  const antes = { dados: 'itens', pix: 'dados' }[ped.etapa];
  if (d.id === 'sacola' && antes) { ped.etapa = antes; desenharSacola(); history.pushState({ janela: 1 }, ''); } else fecharDialogo(d);
});
const irCardapio = () => setTimeout(() => $('#cardapio').scrollIntoView(), 300);
const TAXA = 7, DESLOC = 2;
const ped = { etapa: 'itens', modo: 'Delivery', pag: '', copiado: false, nome: 'Maria Silva', tel: '(00) 90000-0000', end: 'Rua de Exemplo, 123', bairro: 'Centro' };
let pontos = 320;
function contar() { try { sessionStorage.sacola = JSON.stringify(itens); } catch { /* idem */ } const n = itens.reduce((s, i) => s + i.qtd, 0), b = $('#qtd-sacola'); b.textContent = n; b.hidden = !n; const v = $('#ver-sacola'); v.hidden = !n; document.body.classList.toggle('com-sacola', !!n); $('.sacola').classList.toggle('cheia', !!n); v.innerHTML = `<span>Finalizar pedido</span><span class="num">${n} ${n === 1 ? 'item' : 'itens'}, ${reais(sub())}</span>`; }
function por(item) {
  const igual = itens.find(i => i.nome === item.nome && i.extra === item.extra);
  igual ? igual.qtd += item.qtd : itens.push(item);
  contar();
}
const sub = () => itens.reduce((s, i) => s + i.preco * i.qtd, 0);
function conta() {
  const l = [['Produtos', sub()]];
  if (ped.modo === 'Delivery') { l.push(['Entrega', TAXA]); if (/Cr|D[eé]b/.test(ped.pag)) l.push(['Deslocamento (cartão)', DESLOC]); }
  return `<div class="conta num">${l.map(([a, b]) => `<div><span>${a}</span><span>${reais(b)}</span></div>`).join('')}<div class="total"><span>Total</span><span>${reais(l.reduce((s, x) => s + x[1], 0))}</span></div></div>`;
}
function desenharSacola(parado) {
  const d = $('#sacola'); let titulo = 'Sua sacola', corpo, pe = '', volta = '';
  if (ped.etapa === 'itens') {
    corpo = itens.length ? itens.map((i, n) => `<div class="item"><div class="item-arte" style="--f:${i.fundo}">${foto(i)}</div><div><b>${i.nome}</b><small>${i.extra}</small><span class="num">${reais(i.preco * i.qtd)}</span></div><div class="passo"><button data-n="${n}" data-v="-1" aria-label="Tirar um ${i.nome}">−</button><b class="num">${i.qtd}</b><button data-n="${n}" data-v="1" aria-label="Mais um ${i.nome}">+</button></div></div>`).join('')
      : `<div class="fim" style="display:grid;gap:1rem">${foto({ img: 'picole1' })}<h3>Tá vazia ainda</h3><p>Um picolé já resolve.</p><button class="btn" data-fechar data-cardapio>Ver cardápio</button></div>`;
    if (itens.length) pe = `<div class="conta num"><div class="total"><span>Produtos</span><span>${reais(sub())}</span></div></div><button class="btn cheio" data-ir="dados">Continuar</button>`;
  } else if (ped.etapa === 'dados') {
    titulo = 'Seus dados'; volta = 'itens';
    const c = (k, r) => `<label class="campo">${r}<input data-k="${k}" autocomplete="off" ${k === 'tel' ? 'inputmode="tel"' : ''} value="${esc(ped[k])}"></label>`;
    corpo = `<div class="abas">${['Delivery', 'Retirada'].map(m => `<button data-modo="${m}" aria-pressed="${ped.modo === m}">${m === 'Delivery' ? 'Receber em casa' : 'Buscar na loja'}</button>`).join('')}</div>${c('nome', 'Nome')}${c('tel', 'Telefone')}${ped.modo === 'Delivery' ? c('end', 'Endereço') + c('bairro', 'Bairro') + `<fieldset class="pagar"><legend>Como vai pagar?</legend>${['Pix', 'Dinheiro', 'Crédito', 'Débito'].map(m => `<button data-pag="${m}" aria-pressed="${ped.pag === m}">${m}</button>`).join('')}</fieldset>` : '<p>Você paga no balcão quando vier buscar.</p>'}`;
    pe = conta() + `<button class="btn cheio" data-ir="${ped.modo === 'Delivery' && ped.pag === 'Pix' ? 'pix' : 'fim'}">${ped.modo === 'Delivery' && ped.pag === 'Pix' ? 'Ir para o Pix' : ped.modo === 'Delivery' && !ped.pag ? 'Continuar' : 'Enviar pedido'}</button>`;
  } else if (ped.etapa === 'pix') {
    titulo = 'Pagar com Pix'; volta = 'dados';
    corpo = `<p>Copie a chave, pague no app do seu banco e volte para confirmar pelo WhatsApp.</p><div class="pix ${ped.copiado ? 'copiado' : ''}"><span>Chave Pix de exemplo</span><code>chave-de-exemplo</code><button class="btn ${ped.copiado ? 'feito' : ''}" data-copiar>${ped.copiado ? 'Chave copiada' : 'Copiar chave'}</button></div>`;
    pe = conta() + `<button class="btn cheio" data-ir="fim" ${ped.copiado ? '' : 'disabled'}>${ped.copiado ? 'Confirmar pelo WhatsApp' : 'Copie a chave para continuar'}</button>`;
  } else {
    titulo = 'Pronto';
    corpo = `<div class="fim" style="display:grid;gap:1rem">${foto({ img: 'taca' })}<h3>Guarda a colher, ${esc(ped.nome.trim().split(' ')[0] || 'cliente')}!</h3><p>${ped.modo}, com ${reais(sub())} em produtos. E mais <strong>${Math.floor(sub())} pontos</strong> para você.</p><p>Esta é uma demonstração: nada foi enviado nem cobrado.</p></div>`;
    pe = '<button class="btn cheio" data-novo>Voltar ao cardápio</button>';
  }
  d.innerHTML = `<div class="gav-topo">${volta ? `<button class="fechar" data-ir="${volta}" aria-label="Voltar">‹</button>` : ''}<h2>${titulo}</h2><button class="fechar" data-fechar aria-label="Fechar">×</button></div><div class="gav-corpo" ${parado ? 'style="animation:none"' : ''}>${corpo}</div>${pe ? `<div class="gav-pe">${pe}</div>` : ''}`;
}
$$('[data-sacola]').forEach(b => b.onclick = () => { if (ped.etapa === 'fim') ped.etapa = 'itens'; desenharSacola(); abrir($('#sacola')); });
$('#sacola').addEventListener('input', e => { if (e.target.dataset.k) ped[e.target.dataset.k] = e.target.value; });
$('#sacola').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const x = b.dataset; if ('cardapio' in x) irCardapio();
  if (x.n) { const i = itens[x.n]; i.qtd += +x.v; if (!i.qtd) itens.splice(x.n, 1); contar(); desenharSacola(true); }
  else if (x.modo) { ped.modo = x.modo; desenharSacola(true); }
  else if (x.pag) { ped.pag = x.pag; desenharSacola(true); }
  else if ('copiar' in x) { try { await navigator.clipboard.writeText('chave-de-exemplo'); } catch { /* demonstração segue sem a área de transferência */ } ped.copiado = true; desenharSacola(true); }
  else if (x.ir) {
    if ((x.ir === 'fim' || x.ir === 'pix')) { const S = $('#sacola'), textos = { nome: 'Falta o seu nome', end: 'Falta a rua e o número', bairro: 'Falta o bairro', tel: 'Digite o telefone com DDD, só números' };
      $$('.erro', S).forEach(e => e.remove()); $$('[aria-invalid]', S).forEach(e => e.removeAttribute('aria-invalid'));
      const ruim = $$('[data-k]', S).find(i => !i.value.trim() || (i.dataset.k === 'tel' && ![10, 11].includes(i.value.replace(/\D/g, '').length)));
      if (ruim) { ruim.setAttribute('aria-invalid', 'true'); ruim.insertAdjacentHTML('afterend', `<span class="erro" role="alert">${textos[ruim.dataset.k]}</span>`); ruim.focus(); return ruim.closest('.campo').scrollIntoView({ block: 'center' }); }
      if (ped.modo === 'Delivery' && !ped.pag) { const f = $('.pagar', S); f.insertAdjacentHTML('beforeend', '<span class="erro" role="alert">Escolha uma forma de pagamento</span>'); return f.scrollIntoView({ block: 'center' }); }
      }
    ped.etapa = x.ir; desenharSacola();
  } else if ('novo' in x) { itens.length = 0; ped.copiado = false; ped.etapa = 'itens'; contar(); fecharDialogo($('#sacola')); irCardapio(); }
});

contar();

/* ---------- Clube ---------- */
let modoCartao = 'link', membro = false;
$('#inscricao .abas').onclick = e => { const b = e.target.closest('button'); if (!b) return; modoCartao = b.dataset.modo; $$('#inscricao .abas button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
function carimbos() {
  $('#carimbos').innerHTML = Array.from({ length: 10 }, (_, i) => { const n = i + 1, tem = membro && n === 1; return `<button data-n="${n}" class="${PREMIOS[n] ? 'premio' : ''} ${tem ? 'tem novo' : ''}" aria-label="Carimbo ${n}${PREMIOS[n] ? ', presente: ' + PREMIOS[n] : ''}">${sabor(SABORES[i % 8].id)}<span>${n}</span></button>`; }).join('');
}
carimbos();
$('#carimbos').onclick = e => { const b = e.target.closest('button'), n = +b?.dataset.n; if (!n) return; if (PREMIOS[n]) granulado(...meio(b), 16); $('#cartao-info').textContent = membro && n === 1 ? `Primeiro carimbo: ${dia(agora)} às ${hora(agora)}` : PREMIOS[n] ? `${n}º carimbo: ${PREMIOS[n]}` : `O ${n}º ainda está vazio. Volta aqui!`; };
$('#inscricao').onsubmit = e => {
  e.preventDefault(); const nome = e.target.nome.value.trim(); if (!nome) return; membro = true;
  $('#cartao-nome').textContent = nome; carimbos(); $('#cartao').classList.add('vira'); setTimeout(() => granulado(...meio($('#carimbos .tem')), 34), calmo ? 0 : 900); $('#cartao-info').textContent = 'O primeiro carimbo é nosso.';
  e.target.hidden = true; const d = $('#inscrito'); d.hidden = false;
  d.innerHTML = `<h3 tabindex="-1">É seu, ${esc(nome.split(' ')[0])}.</h3>` + (modoCartao === 'link' ? '<p>Só faltam nove.</p><button class="btn">Copiar link do cartão</button>' : '<button class="btn">Adicionar à Google Wallet</button><button class="btn">Adicionar à Apple Wallet</button>');
  d.onclick = ev => { if (ev.target.closest('.btn')) avisar('Na demonstração, este botão ainda não gera o cartão real'); };
  $('h3', d).focus({ preventScroll: true });
  if (innerWidth < 900) $('#cartao').scrollIntoView({ block: 'center' });
};
function recompensas() {
  $('#saldo').textContent = pontos;
  $('#recompensas').innerHTML = RECOMPENSAS.map(r => { const f = r.pontos - pontos; return `<li style="--f:${r.fundo}"><div class="pr-foto">${foto(r)}</div><div><b>${r.nome}</b><small class="num">${r.pontos} pontos</small></div><button class="btn peq" data-r="${r.id}" ${f > 0 ? 'disabled' : ''}>${f > 0 ? `Faltam ${f}` : 'Resgatar'}</button></li>`; }).join('');
}
recompensas();
$('#recompensas').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const r = RECOMPENSAS.find(x => x.id == b.dataset.r); pontos -= r.pontos; granulado(...meio(b)); recompensas(); avisar(`${r.nome} resgatada. Saldo: ${pontos} pontos`.replace(/(Pote.*|Brownie.*) resgatada/, '$1 resgatado')); };

/* cartão acompanha o mouse */
if (!calmo) { const c = $('#cartao'); c.onpointermove = e => { if (e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(); c.style.transform = `perspective(60rem) rotateY(${((e.clientX - r.left) / r.width - .5) * 14}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 14}deg)`; }; c.onpointerleave = () => c.style.transform = ''; }
