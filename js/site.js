/* ---------- Monte sua casquinha ---------- */
const palco = $('#palco'), pilha = [];
palco.innerHTML = cone(160, 292, 1.15) + '<g id="bolas"></g>';
$('#sabores').innerHTML = SABORES.map(s => `<button data-sabor="${s.id}"><svg viewBox="-62 -54 124 90" aria-hidden="true">${bolaCrua(s.cor, s.pintas)}</svg>${s.nome}</button>`).join('');
const precoCasquinha = () => [0, 12, 18, 24][pilha.length];
function arrumar() {
  pilha.forEach((b, i) => b.el.style.transform = `translate(160px,${280 - i * 72}px)`);
  $('#montar-lista').textContent = pilha.length ? pilha.map(b => b.s.nome).join(' + ') : 'Escolha o primeiro sabor';
  const btn = $('#montar-add'); btn.disabled = !pilha.length;
  btn.textContent = pilha.length ? `Pôr na sacola · ${reais(precoCasquinha())}` : 'Escolha um sabor';
}
function empilhar(id) {
  if (pilha.length === 3) {
    const p = $('.palco'); p.classList.remove('cheia'); void p.offsetWidth; p.classList.add('cheia');
    $('#montar-lista').textContent = 'Cabem três bolas. Toque em uma para tirar.'; return;
  }
  const s = SABORES.find(x => x.id === id), el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  el.setAttribute('class', 'lugar'); el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', `Tirar ${s.nome}`);
  el.innerHTML = `<g class="cai"><g transform="scale(1.26)">${bolaCrua(s.cor, s.pintas)}</g></g>`;
  const b = { s, el }, tirar = () => { if (!pilha.includes(b)) return; pilha.splice(pilha.indexOf(b), 1); el.classList.add('some'); setTimeout(() => el.remove(), 200); arrumar(); };
  el.onclick = tirar; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tirar(); } };
  pilha.push(b); $('#bolas').append(el); arrumar();
}
$('#sabores').onclick = e => { const b = e.target.closest('button'); if (b) empilhar(b.dataset.sabor); };
arrumar();
['pistache', 'creme', 'morango'].forEach((s, i) => setTimeout(() => pilha.length === i && empilhar(s), 250 + i * 330));
$('#montar-add').onclick = e => {
  por({ nome: 'Casquinha montada', extra: pilha.map(b => b.s.nome).join(', '), preco: precoCasquinha(), tipo: 'casquinha', cores: pilha.slice(0, 2).map(b => b.s.cor), fundo: '#ffd9b5', qtd: 1 });
  const b = e.currentTarget; b.classList.add('feito'); b.textContent = 'Está na sacola!';
  setTimeout(() => { b.classList.remove('feito'); arrumar(); }, 1400);
};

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
const cats = [...CATEGORIAS].sort((a, b) => a.posicao - b.posicao);
let olheiro;
$('#cats').innerHTML = cats.map(c => `<a href="#cat-${c.id}">${c.nome}</a>`).join('');
function listar(q = '') {
  const limpa = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), t = limpa(q.trim());
  $('#lista').innerHTML = cats.map(c => {
    const ps = PRODUTOS.filter(p => p.cat === c.id && limpa(p.nome).includes(t));
    return ps.length ? `<section class="cat" id="cat-${c.id}"><h3>${c.nome}</h3><ul class="produtos">${ps.map(p => `<li><button class="prod" data-id="${p.id}" style="--f:${p.fundo}" ${p.pausa ? 'disabled' : ''}><span class="prod-arte">${arte(p.tipo, p.cores)}</span><span class="prod-texto"><b>${p.nome}</b><span>${p.desc}</span><strong class="num">${p.pausa ? 'Esgotado hoje' : reais(p.preco)}</strong></span></button></li>`).join('')}</ul></section>` : '';
  }).join('') || `<p class="vazio">Nada com “${esc(q)}” no cardápio. Tente outro nome.</p>`;
  $('#cats').hidden = !!t;
  olheiro?.disconnect();
  olheiro = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('#cats a').forEach(a => { const on = a.hash === '#' + e.target.id; a.toggleAttribute('aria-current', on); if (on) $('#cats').scrollTo({ left: a.offsetLeft - 60, behavior: 'smooth' }); });
  }), { rootMargin: '-25% 0px -65%' });
  $$('.cat').forEach(s => olheiro.observe(s));
}
listar();
$('#busca').oninput = e => listar(e.target.value);
$('#lista').onclick = e => { const b = e.target.closest('.prod'); if (b) abrirProduto(PRODUTOS.find(p => p.id == b.dataset.id)); };

/* ---------- Produto e complementos ---------- */
function abrirProduto(p) {
  const d = $('#produto'), esc_ = p.grupos.map(() => new Set()); let qtd = 1, pronto = false;
  d.innerHTML = `<div class="det-arte" style="--f:${p.fundo}">${arte(p.tipo, p.cores)}<button class="fechar" data-fechar aria-label="Fechar">×</button></div>
  <div class="det"><div><h2 id="produto-nome">${p.nome}</h2><p>${p.desc}</p></div>${p.grupos.map((g, i) => { const G = GRUPOS[g]; return `<fieldset class="grupo" data-g="${i}"><legend>${G.nome}<span></span></legend><div class="opcoes">${G.opcoes.map((o, j) => `<button type="button" aria-pressed="false" data-o="${j}" ${o.pausado ? 'disabled' : ''}>${o.nome}${o.pausado ? ' (em falta)' : o.preco ? ` +${reais(o.preco)}` : ''}</button>`).join('')}</div></fieldset>`; }).join('')}</div>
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
    const b = $('.det-pe .btn', d); b.disabled = !!falta;
    b.textContent = falta ? `Escolha ${falta === 'sabor' ? 'o sabor' : 'os sabores'}` : `Adicionar · ${reais((p.preco + escolhas().reduce((s, o) => s + o.preco, 0)) * qtd)}`;
  };
  d.onclick = e => {
    const o = e.target.closest('[data-o]'), q = e.target.closest('[data-q]');
    if (pronto) return;
    if (o) {
      const i = +o.closest('[data-g]').dataset.g, G = GRUPOS[p.grupos[i]], s = esc_[i], j = +o.dataset.o;
      if (s.has(j)) s.delete(j); else { if (s.size >= G.max) { if (G.max > 1) return avisar(`O limite aqui é ${G.max}. Tire um para trocar.`); s.clear(); } s.add(j); }
      atualizar();
    } else if (q) { qtd = Math.max(1, qtd + +q.dataset.q); atualizar(); }
    else if (e.target.closest('.det-pe .btn')) {
      pronto = true;
      por({ nome: p.nome, extra: escolhas().map(x => x.nome).join(', '), preco: p.preco + escolhas().reduce((s, x) => s + x.preco, 0), tipo: p.tipo, cores: p.cores, fundo: p.fundo, qtd });
      e.target.classList.add('feito'); e.target.textContent = 'Adicionado!';
      setTimeout(() => fecharDialogo(d), 750);
    }
  };
  atualizar(); d.showModal(); d.scrollTop = 0;
}

/* ---------- Sacola e checkout ---------- */
const itens = []; const TAXA = 7, DESLOC = 2;
const ped = { etapa: 'itens', modo: 'Delivery', pag: 'Pix', copiado: false, nome: 'Maria Silva', tel: '(00) 90000-0000', end: 'Rua de Exemplo, 123', bairro: 'Centro' };
let pontos = 320;
function contar() { const n = itens.reduce((s, i) => s + i.qtd, 0), b = $('#qtd-sacola'); b.textContent = n; b.hidden = !n; }
function por(item) {
  const igual = itens.find(i => i.nome === item.nome && i.extra === item.extra);
  igual ? igual.qtd += item.qtd : itens.push(item);
  contar(); const s = $('.sacola'); s.classList.remove('pulou'); void s.offsetWidth; s.classList.add('pulou');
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
    corpo = itens.length ? itens.map((i, n) => `<div class="item"><div class="item-arte" style="--f:${i.fundo}">${arte(i.tipo, i.cores)}</div><div><b>${i.nome}</b><small>${i.extra}</small><span class="num">${reais(i.preco * i.qtd)}</span></div><div class="passo"><button data-n="${n}" data-v="-1" aria-label="Tirar um ${i.nome}">−</button><b class="num">${i.qtd}</b><button data-n="${n}" data-v="1" aria-label="Mais um ${i.nome}">+</button></div></div>`).join('')
      : `<div class="fim" style="display:grid;gap:1rem">${arte('casquinha', ['#f1dfc6'])}<h3>Ainda está vazia</h3><p>Escolha algo do cardápio e volte aqui.</p></div>`;
    if (itens.length) pe = `<div class="conta num"><div class="total"><span>Produtos</span><span>${reais(sub())}</span></div></div><button class="btn cheio" data-ir="dados">Continuar</button>`;
  } else if (ped.etapa === 'dados') {
    titulo = 'Como você quer receber?'; volta = 'itens';
    const c = (k, r) => `<label class="campo">${r}<input data-k="${k}" autocomplete="off" value="${esc(ped[k])}"></label>`;
    corpo = `<div class="abas">${['Delivery', 'Retirada'].map(m => `<button data-modo="${m}" aria-pressed="${ped.modo === m}">${m}</button>`).join('')}</div>${c('nome', 'Nome')}${c('tel', 'Telefone')}${ped.modo === 'Delivery' ? c('end', 'Endereço') + c('bairro', 'Bairro') + `<fieldset class="pagar"><legend>Pagamento</legend>${['Pix', 'Dinheiro', 'Crédito', 'Débito'].map(m => `<button data-pag="${m}" aria-pressed="${ped.pag === m}">${m}</button>`).join('')}</fieldset>` : '<p>Você paga no balcão quando vier buscar.</p>'}`;
    pe = conta() + `<button class="btn cheio" data-ir="${ped.modo === 'Delivery' && ped.pag === 'Pix' ? 'pix' : 'fim'}">${ped.modo === 'Delivery' && ped.pag === 'Pix' ? 'Ir para o Pix' : 'Revisar e enviar'}</button>`;
  } else if (ped.etapa === 'pix') {
    titulo = 'Pagar com Pix'; volta = 'dados';
    corpo = `<p>Copie a chave, pague no app do seu banco e volte para confirmar pelo WhatsApp.</p><div class="pix ${ped.copiado ? 'copiado' : ''}"><span>Chave Pix de exemplo</span><code>chave-de-exemplo</code><button class="btn ${ped.copiado ? 'feito' : ''}" data-copiar>${ped.copiado ? 'Chave copiada' : 'Copiar chave'}</button></div>`;
    pe = conta() + `<button class="btn cheio" data-ir="fim" ${ped.copiado ? '' : 'disabled'}>${ped.copiado ? 'Confirmar pelo WhatsApp' : 'Copie a chave para continuar'}</button>`;
  } else {
    titulo = 'Pedido montado';
    corpo = `<div class="fim" style="display:grid;gap:1rem">${arte('taca', ['#f8e2ac', '#ea6283', '#a9bd62'])}<h3>Tudo certo, ${esc(ped.nome.trim().split(' ')[0] || 'cliente')}!</h3><p>${ped.modo}, com ${reais(sub())} em produtos. Este pedido renderia <strong>${Math.floor(sub())} pontos</strong>.</p><p>Esta é uma demonstração: nada foi enviado nem cobrado.</p></div>`;
    pe = '<button class="btn cheio" data-novo>Voltar ao cardápio</button>';
  }
  d.innerHTML = `<div class="gav-topo">${volta ? `<button class="fechar" data-ir="${volta}" aria-label="Voltar">‹</button>` : ''}<h2>${titulo}</h2><button class="fechar" data-fechar aria-label="Fechar">×</button></div><div class="gav-corpo" ${parado ? 'style="animation:none"' : ''}>${corpo}</div>${pe ? `<div class="gav-pe">${pe}</div>` : ''}`;
}
$('#abrir-sacola').onclick = () => { if (ped.etapa === 'fim') ped.etapa = 'itens'; desenharSacola(); $('#sacola').showModal(); };
$('#sacola').addEventListener('input', e => { if (e.target.dataset.k) ped[e.target.dataset.k] = e.target.value; });
$('#sacola').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const x = b.dataset;
  if (x.n) { const i = itens[x.n]; i.qtd += +x.v; if (!i.qtd) itens.splice(x.n, 1); contar(); desenharSacola(true); }
  else if (x.modo) { ped.modo = x.modo; desenharSacola(true); }
  else if (x.pag) { ped.pag = x.pag; desenharSacola(true); }
  else if ('copiar' in x) { try { await navigator.clipboard.writeText('chave-de-exemplo'); } catch { /* demonstração segue sem a área de transferência */ } ped.copiado = true; desenharSacola(true); }
  else if (x.ir) {
    if ((x.ir === 'fim' || x.ir === 'pix')) { const vazio = $$('[data-k]', $('#sacola')).find(i => !i.value.trim()); if (vazio) { vazio.focus(); return avisar('Preencha este campo para continuar'); } }
    ped.etapa = x.ir; desenharSacola();
  } else if ('novo' in x) { itens.length = 0; ped.copiado = false; ped.etapa = 'itens'; contar(); fecharDialogo($('#sacola')); }
});

/* ---------- Clube ---------- */
let modoCartao = 'link', membro = false;
const textoModo = () => $('#modo').textContent = modoCartao === 'link' ? 'Você recebe um link e um QR Code só seus. Abre em qualquer celular.' : 'O cartão fica guardado na Google Wallet ou na Apple Wallet, junto dos seus outros cartões.';
textoModo();
$('#inscricao .abas').onclick = e => { const b = e.target.closest('button'); if (!b) return; modoCartao = b.dataset.modo; $$('#inscricao .abas button').forEach(x => x.setAttribute('aria-pressed', x === b)); textoModo(); };
function carimbos() {
  $('#carimbos').innerHTML = Array.from({ length: 10 }, (_, i) => { const n = i + 1, tem = membro && n === 1; return `<button data-n="${n}" class="${PREMIOS[n] ? 'premio' : ''} ${tem ? 'tem novo' : ''}" aria-label="Carimbo ${n}${PREMIOS[n] ? ', prêmio: ' + PREMIOS[n] : ''}">${tem ? arte('casquinha', ['#ea6283']) : n}</button>`; }).join('');
}
carimbos();
$('#carimbos').onclick = e => { const n = +e.target.closest('button')?.dataset.n; if (!n) return; $('#cartao-info').textContent = membro && n === 1 ? `Primeiro carimbo: ${dia(agora)} às ${hora(agora)}` : PREMIOS[n] ? `${n}º carimbo: ${PREMIOS[n]}` : `O ${n}º carimbo ainda está esperando você.`; };
$('#inscricao').onsubmit = e => {
  e.preventDefault(); const nome = e.target.nome.value.trim(); if (!nome) return; membro = true;
  $('#cartao-nome').textContent = nome; carimbos(); $('#cartao').classList.add('vira'); $('#cartao-info').textContent = 'Seu primeiro carimbo é por nossa conta.';
  e.target.hidden = true; const d = $('#inscrito'); d.hidden = false;
  d.innerHTML = `<h3 tabindex="-1">Bem-vindo ao Clube, ${esc(nome.split(' ')[0])}!</h3>` + (modoCartao === 'link' ? '<p>Seu cartão já tem o primeiro carimbo.</p><button class="btn">Copiar link do cartão</button>' : '<p>Agora escolha onde guardar o cartão.</p><button class="btn">Adicionar à Google Wallet</button><button class="btn">Adicionar à Apple Wallet</button>');
  d.onclick = ev => { if (ev.target.closest('.btn')) avisar('Na demonstração, este botão ainda não gera o cartão real'); };
  $('h3', d).focus({ preventScroll: true });
  if (innerWidth < 960) $('#cartao').scrollIntoView({ block: 'center' });
};
function recompensas() {
  $('#saldo').textContent = pontos;
  $('#recompensas').innerHTML = RECOMPENSAS.map(r => { const f = r.pontos - pontos; return `<li>${arte(r.tipo, r.cores)}<div><b>${r.nome}</b><small class="num">${r.pontos} pontos</small><div class="barra"><i style="width:${Math.min(100, pontos / r.pontos * 100)}%"></i></div></div><button class="btn peq" data-r="${r.id}" ${f > 0 ? 'disabled' : ''}>${f > 0 ? `Faltam ${f}` : 'Resgatar'}</button></li>`; }).join('');
}
recompensas();
$('#recompensas').onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const r = RECOMPENSAS.find(x => x.id == b.dataset.r); pontos -= r.pontos; recompensas(); avisar(`${r.nome} resgatada. Saldo: ${pontos} pontos`.replace(/(Pote.*|Brownie.*) resgatada/, '$1 resgatado')); };
