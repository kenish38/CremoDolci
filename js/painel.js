/* Estado só em memória: recarregar a página volta tudo ao começo. */
const atras = m => new Date(Date.now() - m * 60000);
const hm = m => atras(m).toTimeString().slice(0, 5);
const prod = id => PRODUTOS.find(p => p.id === id);
const it = (id, q, comp = '', obs = '') => ({ id, q, comp, obs, nome: prod(id).nome, valor: prod(id).preco * q });
const EQUIPE = [{ nome: 'Bruna Santos', pontos: [240, 95, 35].map(hm) }, { nome: 'Carlos Oliveira', pontos: [180].map(hm) }, { nome: 'Fernanda Lima', pontos: [] }, { nome: 'João Paulo', pontos: ['08:30', '12:00', '13:00', '17:30'] }];
const TEL = '(00) 90000-0000';
let pedidos = [
  { n: 1031, tipo: 'Delivery', cliente: 'Fernanda Alves', em: atras(26), st: 'preparo', pag: 'Pix', itens: [it(4, 1, 'Granola, paçoca'), it(8, 1)] },
  { n: 1032, tipo: 'Mesa', mesa: 2, cliente: 'João Silva', em: atras(22), st: 'finalizado', itens: [it(6, 1, 'Creme, morango, pistache')] },
  { n: 1033, tipo: 'Retirada', cliente: 'Ana Costa', em: atras(18), st: 'finalizado', itens: [it(3, 1, 'Chocolate, flocos')] },
  { n: 1034, tipo: 'Delivery', cliente: 'João Santos', em: atras(12), st: 'preparo', pag: 'Crédito', itens: [it(5, 2, 'Leite em pó, morango', 'Um deles sem banana')] },
  { n: 1035, tipo: 'Mesa', mesa: 5, cliente: 'Maria Silva', em: atras(9), st: 'preparo', itens: [it(6, 1, 'Chocolate, creme, flocos', 'Calda à parte'), it(8, 2), it(1, 1, 'Morango')] },
  { n: 1036, tipo: 'Mesa', mesa: 3, cliente: 'Rafael Nunes', em: atras(6), st: 'preparo', itens: [it(12, 1), it(7, 1, 'Creme')] },
  { n: 1037, tipo: 'Retirada', cliente: 'Beatriz Rocha', em: atras(3), st: 'preparo', itens: [it(2, 2, 'Pistache, limão')] },
];
pedidos.forEach(p => { p.tel = TEL; p.valor = p.itens.reduce((s, i) => s + i.valor, 0); p.taxa = p.tipo === 'Delivery' ? 7 : 0; if (p.st === 'finalizado') { p.colab = 'Bruna Santos'; p.fim = atras((Date.now() - p.em) / 60000 - 14); } });
const nomesH = ['Maria Silva', 'Carlos Lima', 'Ana Costa', 'João Silva', 'Fernanda Alves', 'Rafael Nunes'], tiposH = ['Delivery', 'Mesa', 'Retirada', 'Mesa', 'Delivery'];
const historico = Array.from({ length: 18 }, (_, i) => { const itens = [it(i % 12 + 1, i % 3 + 1), it((i * 5) % 12 + 1, 1)], em = haDias(1 + Math.floor(i * 1.5)); em.setHours(14 + i % 7, i * 7 % 60); const min = 11 + i * 5 % 13; return { n: 1030 - i, tipo: tiposH[i % 5], cliente: nomesH[i % 6], tel: TEL, em, fim: new Date(+em + min * 60000), st: 'entregue', colab: EQUIPE[i % 4].nome, itens, valor: itens.reduce((s, x) => s + x.valor, 0), taxa: tiposH[i % 5] === 'Delivery' ? 7 : 0, comanda: i % 6 === 3 ? 10 + i : null }; });
const mk = (nome, n, saldo, aniv, cidade) => ({ nome, tel: TEL, saldo, aniv, cidade, datas: Array.from({ length: n }, (_, i) => haDias((n - i) * 6)) });
const hojeDM = dia(new Date()).slice(0, 5);
const clientes = [mk('Maria Silva', 6, 320, '12/08', 'Cidade de exemplo'), mk('João Santos', 2, 145, hojeDM, 'Cidade de exemplo'), mk('Ana Costa', 9, 410, '03/05', 'Cidade de exemplo'), mk('Rafael Nunes', 1, 60, hojeDM, 'Cidade de exemplo')];
const resgates = [{ c: 'Ana Costa', r: 'Casquinha especial', p: 200, em: haDias(1), ok: false }, { c: 'Maria Silva', r: 'Pote 500 ml', p: 250, em: haDias(4), ok: true }];
const cfg = { cozinha: true, painel: true, impressora: true, som: false };
const u = { filtro: 'Todos', aba: 'lista', card: 'produtos', rel: 'vendas', relTipo: 'Todos', relQ: '', relDias: 30, colab: null, cli: 0, cliQ: '', regra: 1 };
const MANUAIS = {
  casquinha: ['Lave as mãos e troque a luva.', 'Confira a casquinha: descarte se estiver trincada.', 'Modele as bolas com a concha limpa e seca.', 'Finalize com a cobertura e entregue na hora.'],
  acai: ['Lave as mãos e troque a luva.', 'Coloque o açaí no pote gelado até a marca.', 'Corte a banana e o morango na hora.', 'Monte as frutas de um lado e a granola do outro.'],
  padrao: ['Lave as mãos e troque a luva.', 'Separe os ingredientes e confira a validade.', 'Monte na ordem da ficha do produto.', 'Limpe a borda, finalize e confira as observações do pedido.'],
};
const manualDe = id => MANUAIS['m' + id] || MANUAIS[prod(id).tipo] || MANUAIS.padrao;

const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const VISTAS = [
  ['painel', 'Painel', 'M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z'], ['pedidos', 'Pedidos', 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'],
  ['cozinha', 'Cozinha', 'M7 13a4 4 0 1 1 1-8 4.5 4.5 0 0 1 8 0 4 4 0 1 1 1 8v7H7zM7 16h10'], ['colaboradores', 'Colaboradores', 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 3.5 6'],
  ['cardapio', 'Cardápio', 'M7 10l5 11 5-11M6 10a6 6 0 1 1 12 0z'], ['clube', 'Clube CremoDolci', 'M3 6h18v12H3zM3 10h18M7 14h4'],
  ['pontos', 'Pontos e Recompensas', 'M12 3l2.7 5.8 6.3.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7z'], ['relatorios', 'Relatórios', 'M4 20h16M7 16v-5M12 16V5M17 16V9'],
  ['config', 'Configuração', 'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM9 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z'],
];
const tag = t => `<span class="tag ${t}">${t}</span>`;
const NOMEST = { preparo: 'Em preparo', finalizado: 'Finalizado', entregue: 'Entregue' };
const status = s => `<span class="tag st-${s}">${NOMEST[s]}</span>`;
const abas = (k, ops) => `<div class="abas solta">${ops.map(([v, r]) => `<button data-set="${k}" data-v="${v}" aria-pressed="${u[k] === v}">${r}</button>`).join('')}</div>`;
const abertos = () => pedidos.filter(p => !p.comanda && p.st !== 'entregue');
const selEquipe = (nome, rot) => `<select class="entrada" ${nome} aria-label="${rot}"><option value="">${rot}</option>${EQUIPE.map(c => `<option>${esc(c.nome)}</option>`).join('')}</select>`;
const minutos = h => h.split(':').reduce((a, b) => a * 60 + +b, 0);
const trabalhou = p => { let t = 0; for (let i = 0; i + 1 < p.length; i += 2) t += (minutos(p[i + 1]) - minutos(p[i]) + 1440) % 1440; return `${Math.floor(t / 60)}h${String(t % 60).padStart(2, '0')}`; };
const todos = () => [...pedidos].reverse().concat(historico);

const tabelaPedidos = ps => ps.length ? `<div class="rola"><table class="empilha"><thead><tr><th>Pedido</th><th>Cliente</th><th>Tipo</th><th>Horário</th><th>Status</th><th><span class="sr">Ações</span></th></tr></thead><tbody>${ps.map(p => `<tr data-linha="${p.n}"><td><b>${p.n}</b></td><td>${esc(p.cliente)}</td><td>${tag(p.tipo)}</td><td>${hora(p.em)}</td><td>${status(p.st)}</td><td><div class="linha"><button class="btn texto peq" data-act="detalhes" data-n="${p.n}">Detalhes</button><button class="btn leve peq" data-act="transferir" data-n="${p.n}">Transferir</button></div></td></tr>`).join('')}</tbody></table></div>` : '<p class="suave">Nenhum pedido aberto aqui.</p>';

const telas = {
  painel() {
    const n = t => abertos().filter(p => p.tipo === t).length, com = pedidos.filter(p => p.comanda).length;
    return `<div class="contas">${[['Mesa', n('Mesa')], ['Delivery', n('Delivery')], ['Retirada', n('Retirada')], ['Comanda', com]].map(([t, q]) => `<button class="conta-t ${t}" data-act="ver" data-t="${t}">${t}<b class="num">${q}</b>${t === 'Comanda' ? 'transferidos' : q === 1 ? 'pedido aberto' : 'pedidos abertos'}</button>`).join('')}</div>
    <section class="bloco"><h2>Pedidos recentes</h2>${tabelaPedidos([...abertos()].reverse())}</section>`;
  },
  pedidos() {
    if (u.aba === 'mesas') return abas('aba', [['lista', 'Lista'], ['mesas', 'Mapa de mesas']]) + `<div class="mesas">${Array.from({ length: 12 }, (_, i) => { const p = pedidos.find(p => p.mesa === i + 1 && !p.comanda); return `<button class="mesa ${p ? p.st === 'entregue' ? 'entregue' : 'ocupada' : ''}" data-act="${p ? 'detalhes' : 'mesa'}" data-n="${p ? p.n : i + 1}">Mesa<b class="num">${i + 1}</b>${p ? p.st === 'entregue' ? 'Entregue' : 'Pedido ' + p.n : 'Livre'}</button>`; }).join('')}</div>`;
    const com = u.filtro === 'Comanda', ps = com ? pedidos.filter(p => p.comanda) : abertos().filter(p => u.filtro === 'Todos' || p.tipo === u.filtro);
    return abas('aba', [['lista', 'Lista'], ['mesas', 'Mapa de mesas']]) + abas('filtro', ['Todos', 'Mesa', 'Delivery', 'Retirada', 'Comanda'].map(x => [x, x])) + `<section class="bloco">${com ? ps.length ? `<ul class="lista-b">${ps.map(p => `<li><b>Comanda ${p.comanda}</b><span>Pedido ${p.n}, ${esc(p.cliente)}</span>${tag(p.tipo)}<button class="btn leve peq fim" data-act="detalhes" data-n="${p.n}">Detalhes</button></li>`).join('')}</ul>` : '<p class="suave">Nenhum pedido foi transferido ainda.</p>' : tabelaPedidos(ps)}</section>`;
  },
  cozinha() {
    const fila = pedidos.filter(p => p.st === 'preparo').sort((a, b) => a.em - b.em);
    const ficha = p => `<article class="ficha" data-linha="${p.n}"><div class="ficha-topo ${p.tipo}"><b>${p.tipo === 'Mesa' ? 'Mesa ' + p.mesa : p.tipo}</b><span>${p.n}, ${esc(p.cliente)}</span><span class="num">${Math.round((Date.now() - p.em) / 60000)} min</span></div><ul>${p.itens.map(i => `<li><button class="btn leve peq" data-act="manual" data-id="${i.id}" aria-label="Manual de ${i.nome}">Manual</button><div><b>${i.q}x ${i.nome}</b>${i.comp ? `<span>${i.comp}</span>` : ''}${i.obs ? `<em>${i.obs}</em>` : ''}</div><span class="foto" style="--f:${prod(i.id).fundo}">${foto(prod(i.id))}</span></li>`).join('')}</ul><div class="ficha-pe">${selEquipe('data-resp', 'Quem preparou?')}<button class="btn" data-act="finalizar" data-n="${p.n}">Finalizar</button></div></article>`;
    const col = (t, ps) => `<section><h2>${t} (${ps.length})</h2>${ps.map(ficha).join('') || '<p class="bloco suave">Tudo pronto por aqui.</p>'}</section>`;
    return `<div class="cozinha">${col('Mesas', fila.filter(p => p.tipo === 'Mesa'))}${col('Delivery e Retirada', fila.filter(p => p.tipo !== 'Mesa'))}</div>`;
  },
  colaboradores() {
    const c = EQUIPE[u.colab];
    const dir = !c ? '<section class="bloco"><h2>Ponto da equipe</h2><p class="suave">Escolha seu nome na lista para entrar.</p></section>' : !u.logado ? `<form class="bloco form" data-form="entrar"><h2>Olá, ${esc(c.nome.split(' ')[0])}</h2><label class="campo">Senha<input type="password" autocomplete="off" placeholder="Qualquer senha serve na demonstração" required></label><button class="btn">Entrar</button></form>`
      : `<section class="bloco form"><div class="linha"><h2>${esc(c.nome)}</h2><span class="suave fim">Hoje, ${dia(new Date())}</span></div><div class="ponto">${['Entrada', 'Intervalo', 'Retorno', 'Saída'].map((r, i) => `<div class="${u.novo === i ? 'novo' : ''}"><b class="num">${c.pontos[i] || '--:--'}</b>${r}</div>`).join('')}</div><p>Total trabalhado hoje</p><p class="grande num">${trabalhou(c.pontos)}</p><button class="btn" data-act="bater" ${c.pontos.length > 3 ? 'disabled' : ''}>${c.pontos.length > 3 ? 'Os quatro registros de hoje já foram feitos' : 'Registrar hora'}</button><div class="linha"><button class="btn leve" data-act="rel-horas">Relatório de horas</button><button class="btn leve" data-act="rel-pratos">Pratos produzidos</button></div></section>`;
    return `<div class="duas"><section class="bloco"><h2>Quem é você?</h2><div class="lista-b">${EQUIPE.map((c, i) => `<button data-act="colab" data-i="${i}" aria-pressed="${u.colab === i}"><span class="inicial">${esc(c.nome[0])}</span>${esc(c.nome)}</button>`).join('')}</div></section>${dir}</div>`;
  },
  cardapio() {
    const top = `<div class="linha">${abas('card', [['categorias', 'Categorias'], ['produtos', 'Produtos'], ['complementos', 'Complementos']])}<button class="btn leve fim" data-act="ordem">Ordem das categorias</button></div>`;
    const ord = [...CATEGORIAS].sort((a, b) => a.posicao - b.posicao);
    if (u.card === 'categorias') return top + `<section class="bloco"><ul class="lista-b">${ord.map(c => `<li class="${c.pausa ? 'pausado' : ''}"><span class="foto" style="--f:${c.fundo}">${foto(c)}</span><div><b>${c.posicao}. ${c.nome}</b><br><span class="suave">${PRODUTOS.filter(p => p.cat === c.id).length} produtos</span></div><button class="btn leve peq fim" data-act="pausa-cat" data-id="${c.id}">${c.pausa ? 'Reativar' : 'Pausar'}</button></li>`).join('')}</ul></section>`;
    if (u.card === 'complementos') return top + Object.entries({ cobertura: GRUPOS.cobertura, extras: GRUPOS.extras }).map(([k, g]) => `<section class="bloco"><h2>${g.nome}</h2><p class="suave">Mínimo ${g.min}, máximo ${g.max}</p>${g.opcoes.map((o, i) => `<label class="chave"><span>${o.nome} <span class="suave num">+${reais(o.preco)}</span></span><input type="checkbox" role="switch" data-comp="${k}" data-i="${i}" ${o.pausado ? '' : 'checked'}></label>`).join('')}</section>`).join('');
    return top + `<section class="bloco"><ul class="lista-b">${PRODUTOS.map(p => `<li class="${p.pausa ? 'pausado' : ''}"><span class="foto" style="--f:${p.fundo}">${foto(p)}</span><div><b>${p.nome}</b><br><span class="suave num">${p.pausa ? p.pausa === 'hoje' ? 'Pausado só hoje' : 'Pausado até reativar' : reais(p.preco)}</span></div><div class="linha fim">${p.pausa ? `<button class="btn peq" data-act="pausa" data-id="${p.id}" data-v="">Reativar</button>` : `<button class="btn leve peq" data-act="pausa" data-id="${p.id}" data-v="hoje">Pausar hoje</button><button class="btn leve peq" data-act="pausa" data-id="${p.id}" data-v="sempre">Pausar sempre</button>`}</div></li>`).join('')}</ul></section>`;
  },
  clube() {
    const c = clientes[u.cli], hj = c.datas.some(d => dia(d) === dia(new Date())), aniv = clientes.filter(x => x.aniv === hojeDM).sort((a, b) => !!a.parab - !!b.parab);
    return `<div class="duas"><div class="form"><section class="bloco"><h2>Clientes</h2><input class="entrada" id="busca-cli" type="search" placeholder="Nome ou telefone" aria-label="Buscar cliente" value="${esc(u.cliQ)}"><div class="lista-b" id="lista-cli" style="margin-top:.6rem">${listaCli()}</div></section>
    <section class="bloco"><h2>Aniversários de hoje</h2><ul class="lista-b">${aniv.map(x => `<li><span>${esc(x.nome)}</span><button class="btn peq fim ${x.parab ? 'feito' : 'leve'}" data-act="parabens" data-i="${clientes.indexOf(x)}" ${x.parab ? 'disabled' : ''}>${x.parab ? 'Marcado' : 'Preparar mensagem'}</button></li>`).join('')}</ul></section></div>
    <section class="form"><div class="cartao"><div class="linha"><b>${esc(c.nome)}</b><span class="fim">Nível ${c.datas.length > 6 ? 3 : c.datas.length > 2 ? 2 : 1}</span></div><p>Aniversário ${c.aniv}, ${c.cidade}</p><div class="carimbos">${Array.from({ length: 10 }, (_, i) => `<button data-act="carimbo" data-i="${i}" class="${PREMIOS[i + 1] ? 'premio' : ''} ${c.datas[i] ? 'tem' : ''} ${u.novoC === i ? 'novo' : ''}" aria-label="Carimbo ${i + 1}">${c.datas[i] ? sabor(SABORES[i % 8].id) : i + 1}</button>`).join('')}</div></div>
    <div class="linha"><button class="btn" data-act="carimbar" ${hj || c.datas.length > 9 ? 'disabled' : ''}>${c.datas.length > 9 ? 'Cartão completo' : hj ? 'Já carimbado hoje' : 'Carimbar cartão'}</button><button class="btn leve" data-act="link">Enviar link do cartão</button></div>
    <section class="bloco"><h2>Prêmios deste cartão</h2>${Object.entries(PREMIOS).map(([n, t]) => `<p class="chave"><span>${n}º carimbo: ${t}</span><span class="tag ${c.datas.length >= n ? 'st-finalizado' : ''}">${c.datas.length >= n ? 'Liberado' : `Faltam ${n - c.datas.length}`}</span></p>`).join('')}</section></section></div>`;
  },
  pontos() {
    return `<section class="bloco form"><h2>Regra de acúmulo</h2><label class="campo">Pontos por real gasto: <output class="grande num" id="regra-v">${u.regra}</output><input type="range" id="regra" min="1" max="10" value="${u.regra}"></label><p id="regra-ex">Um pedido de R$ 50,00 rende ${50 * u.regra} pontos.</p></section>
    <section class="bloco"><h2>Recompensas</h2><ul class="lista-b">${RECOMPENSAS.map(r => `<li class="${r.ativo ? '' : 'pausado'}"><span class="foto" style="--f:${r.fundo}">${foto(r)}</span><div><b>${r.nome}</b><br><span class="suave num">${r.pontos} pontos</span></div><button class="btn leve peq fim" data-act="recomp" data-id="${r.id}">${r.ativo ? 'Pausar' : 'Reativar'}</button></li>`).join('')}</ul></section>
    <section class="bloco"><h2>Resgates</h2><ul class="lista-b">${resgates.map((r, i) => `<li><div><b>${r.c}</b><br><span class="suave num">${r.r}, ${r.p} pontos, ${dia(r.em)}</span></div><button class="btn peq fim ${r.ok ? 'feito' : ''}" data-act="resgate" data-i="${i}" ${r.ok ? 'disabled' : ''}>${r.ok ? 'Entregue' : 'Marcar entrega'}</button></li>`).join('')}</ul></section>`;
  },
  relatorios() {
    const top = abas('rel', [['vendas', 'Vendas'], ['producao', 'Produção'], ['horas', 'Horas']]);
    if (u.rel === 'horas') return top + `<section class="bloco"><h2>Horas de hoje</h2><div class="rola"><table><thead><tr><th>Colaborador</th><th>Entrada</th><th>Intervalo</th><th>Retorno</th><th>Saída</th><th class="dir">Total</th></tr></thead><tbody>${EQUIPE.map(c => `<tr><td>${esc(c.nome)}</td>${[0, 1, 2, 3].map(i => `<td>${c.pontos[i] || '--'}</td>`).join('')}<td class="dir"><b>${trabalhou(c.pontos)}</b></td></tr>`).join('')}</tbody></table></div></section>`;
    if (u.rel === 'producao') return top + `<section class="bloco"><h2>Produção por colaborador</h2><div class="rola"><table><thead><tr><th>Colaborador</th><th class="dir">Pedidos</th><th class="dir">Produtos</th><th class="dir">Tempo médio</th></tr></thead><tbody>${EQUIPE.map(c => { const ps = todos().filter(p => p.colab === c.nome && p.fim); return `<tr><td>${esc(c.nome)}</td><td class="dir">${ps.length}</td><td class="dir">${ps.reduce((s, p) => s + p.itens.reduce((a, i) => a + i.q, 0), 0)}</td><td class="dir">${ps.length ? Math.round(ps.reduce((s, p) => s + (p.fim - p.em) / 60000, 0) / ps.length) + ' min' : '--'}</td></tr>`; }).join('')}</tbody></table></div></section>`;
    return top + abas('relTipo', ['Todos', 'Delivery', 'Retirada', 'Mesa', 'Comanda'].map(x => [x, x])) + `<div class="form par"><input class="entrada" type="search" id="rel-q" placeholder="Cliente ou número do pedido" aria-label="Filtrar vendas" value="${esc(u.relQ)}"><select class="entrada" id="rel-d" aria-label="Período">${[[0, 'Hoje'], [7, 'Últimos 7 dias'], [30, 'Últimos 30 dias']].map(([v, r]) => `<option value="${v}" ${u.relDias == v ? 'selected' : ''}>${r}</option>`).join('')}</select></div><section class="bloco" id="rel-res">${vendas()}</section>`;
  },
  config() {
    const campo = (r, v = '') => `<label class="campo">${r}<input value="${v}"></label>`, chave = (k, r) => `<label class="chave">${r}<input type="checkbox" role="switch" data-cfg="${k}" ${cfg[k] ? 'checked' : ''}></label>`, salvar = '<button class="btn" data-act="salvar">Salvar</button>';
    return [
      ['Dados da empresa', `<div class="form par">${campo('Nome', 'CremoDolci')}${campo('Telefone', '(00) 0000-0000')}${campo('Endereço', 'Endereço da loja')}${campo('Instagram', '@cremodolci')}</div>${salvar}`],
      ['Dados para entrega', `<div class="form par">${campo('Taxa de entrega', 'R$ 7,00')}${campo('Deslocamento (crédito e débito)', 'R$ 2,00')}</div>${salvar}`],
      ['Impressão', chave('cozinha', 'Impressão na Cozinha') + chave('painel', 'Impressão no Painel') + chave('impressora', 'Simular impressora conectada')],
      ['Alertas e sons', chave('som', 'Som de novo pedido') + '<label class="campo">Volume<input type="range" value="70"></label>'],
      ['Manual de manipulação', `<ul class="lista-b">${PRODUTOS.map(p => `<li>${p.nome}<button class="btn leve peq fim" data-act="editar-manual" data-id="${p.id}">Editar</button></li>`).join('')}</ul>`],
      ['Atalhos e ferramentas', `<div class="atalhos">${[['fechamento', 'Fechamento'], ['cadastro', 'Cadastro de colaboradores'], ['ir-relatorios', 'Relatórios'], ['ir-pontos', 'Pontos e Recompensas']].map(([a, r]) => `<button class="btn leve" data-act="${a}">${r}</button>`).join('')}</div>`],
    ].map(([t, c], i) => `<details name="cfg" ${i === (u.cfgAberta ?? 2) ? 'open' : ''}><summary>${t}</summary><div class="dentro">${c}</div></details>`).join('');
  },
};
const listaCli = () => clientes.map((x, i) => [x, i]).filter(([x]) => (x.nome + x.tel).toLowerCase().includes(u.cliQ.toLowerCase())).map(([x, i]) => `<button data-act="cliente" data-i="${i}" aria-pressed="${u.cli === i}"><span class="inicial">${esc(x.nome[0])}</span><span>${esc(x.nome)}</span><span class="suave fim num">${x.datas.length}/10</span></button>`).join('') || '<p class="suave">Ninguém encontrado.</p>';
function vendas() {
  const lim = haDias(u.relDias); lim.setHours(0, 0, 0, 0); const q = u.relQ.toLowerCase();
  const ps = todos().filter(p => p.em >= lim && (u.relTipo === 'Todos' || (u.relTipo === 'Comanda' ? p.comanda : p.tipo === u.relTipo)) && (p.cliente + p.n).toLowerCase().includes(q));
  return `<p>Total em ${ps.length} ${ps.length === 1 ? 'pedido' : 'pedidos'}</p><p class="grande num">${reais(ps.reduce((s, p) => s + p.valor + p.taxa, 0))}</p>` + (ps.length ? `<div class="rola"><table><thead><tr><th>Pedido</th><th>Cliente</th><th>Tipo</th><th>Data</th><th>Produção</th><th>Preparado por</th><th class="dir">Total</th></tr></thead><tbody>${ps.map(p => `<tr><td><b>${p.n}</b></td><td>${esc(p.cliente)}</td><td>${tag(p.tipo)}${p.comanda ? ` <span class="tag Comanda">Comanda ${p.comanda}</span>` : ''}</td><td>${dia(p.em)} ${hora(p.em)}</td><td>${p.fim ? Math.round((p.fim - p.em) / 60000) + ' min' : '--'}</td><td>${esc(p.colab || '--')}</td><td class="dir">${reais(p.valor + p.taxa)}</td></tr>`).join('')}</tbody></table></div>` : '');
}

/* ---------- Navegação ---------- */
let atual = '';
$('#menu').innerHTML = VISTAS.map(([id, r, d]) => `<a href="#${id}">${ic(d)}${r}</a>`).join('');
function render(entra) {
  const v = $('#vista'); v.innerHTML = telas[atual](); v.classList.remove('entra');
  if (entra) { void v.offsetWidth; v.classList.add('entra'); }
  u.novo = u.novoC = null;
}
const menuAberto = on => { $('#lado').classList.toggle('aberto', on); $('#abrir-menu').setAttribute('aria-expanded', on); };
function navegar() {
  const id = location.hash.slice(1), v = VISTAS.find(x => x[0] === id) || VISTAS[0]; atual = v[0];
  $('#titulo').textContent = v[1]; $$('#menu a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + atual));
  menuAberto(false); render(true); scrollTo({ top: 0, behavior: 'instant' });
}
addEventListener('hashchange', navegar);
$('#abrir-menu').onclick = e => { e.stopPropagation(); menuAberto(true); $('#menu a').focus(); };
document.addEventListener('click', e => { if (!e.target.closest('#lado')) menuAberto(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menuAberto(false); });
const tique = () => $('#relogio').textContent = hora(new Date()); tique(); setInterval(tique, 10000);

/* ---------- Janelas ---------- */
const J = $('#janela');
function janela(t, corpo) { J.innerHTML = `<div class="jan"><div class="jan-topo"><h2 id="jan-t">${t}</h2><button class="fechar" data-fechar aria-label="Fechar">×</button></div>${corpo}</div>`; J.setAttribute('aria-labelledby', 'jan-t'); if (!J.open) J.showModal(); }
const pedido = n => todos().find(p => p.n == n);
const sairLinha = (n, fn) => { $(`[data-linha="${n}"]`)?.classList.add('out'); setTimeout(() => { fn(); render(); }, 320); };
function imprimir(onde, ok) { if (!cfg[onde]) return avisar(ok); avisar(cfg.impressora ? `${ok} Ficha enviada para impressão (simulação).` : 'Não foi possível imprimir. Não existe impressora instalada ou conectada.'); }

const acoes = {
  ver(x) { u.aba = 'lista'; u.filtro = x.t; location.hash = 'pedidos'; },
  detalhes(x) {
    const p = pedido(x.n);
    janela(`Pedido ${p.n}`, `<div class="linha">${tag(p.tipo)}${p.comanda ? `<span class="tag Comanda">Comanda ${p.comanda}</span>` : ''}${status(p.st)}</div><p>${esc(p.cliente)}, ${p.tel}${p.mesa ? `, mesa ${p.mesa}` : ''}${p.pag ? `<br>Pagamento: ${p.pag}` : ''}${p.colab ? `<br>Preparado por ${esc(p.colab)}` : ''}${p.operador ? `<br>Atendido por ${esc(p.operador)}` : ''}</p><ul class="itens num">${p.itens.map(i => `<li><span>${i.q}x ${i.nome}<small>${[i.comp, i.obs].filter(Boolean).join('. ')}</small></span><span>${reais(i.valor)}</span></li>`).join('')}${p.taxa ? `<li><span>Entrega</span><span>${reais(p.taxa)}</span></li>` : ''}<li><b>Total</b><b>${reais(p.valor + p.taxa)}</b></li></ul>${p.st === 'entregue' || p.comanda ? '' : `<form class="form" data-form="entregar" data-n="${p.n}">${selEquipe('name="op" required', 'Quem atendeu?')}<div class="linha"><button class="btn" ${p.st === 'preparo' ? 'disabled' : ''}>${p.st === 'preparo' ? 'Aguardando a cozinha' : 'Registrar entrega'}</button><button type="button" class="btn leve" data-act="transferir" data-n="${p.n}">Transferir para comanda</button></div></form>`}`);
  },
  transferir(x) {
    const p = pedido(x.n);
    janela('Transferir para comanda', `<p>Pedido ${p.n}, ${esc(p.cliente)}, ${reais(p.valor + p.taxa)}. Ele sai da lista de abertos e continua no histórico como ${p.tipo}.</p><form class="form" data-form="transferir" data-n="${p.n}"><label class="campo">Número da comanda<input name="num" type="number" min="1" max="999" inputmode="numeric" required></label><label class="campo">Operador${selEquipe('name="op" required', 'Escolha seu nome')}</label><button class="btn cheio">Confirmar transferência</button></form>`);
  },
  mesa(x) { janela(`Mesa ${x.n}`, '<p>Mesa livre. O cliente aponta a câmera para o QR Code da mesa e o cardápio abre já identificado.</p><p class="suave">O QR Code real entra na versão funcional.</p>'); },
  manual(x) { janela(prod(+x.id).nome, `<p class="suave">Manual de manipulação (texto de exemplo)</p><ol>${manualDe(+x.id).map(p => `<li>${esc(p)}</li>`).join('')}</ol>`); },
  'editar-manual'(x) { janela(prod(+x.id).nome, `<form class="form" data-form="manual" data-id="${x.id}">${manualDe(+x.id).map((p, i) => `<label class="campo">Passo ${i + 1}<input value="${esc(p)}" required></label>`).join('')}<button class="btn cheio">Salvar manual</button></form>`); },
  finalizar(x, b) {
    const s = $('select', b.parentElement); if (!s.value) { s.focus(); return avisar('Escolha quem preparou antes de finalizar'); }
    const quem = s.value; b.classList.add('feito'); b.textContent = 'Finalizado'; b.disabled = true;
    setTimeout(() => sairLinha(x.n, () => { const p = pedido(x.n); p.st = 'finalizado'; p.colab = quem; p.fim = new Date(); imprimir('cozinha', `Pedido ${p.n} finalizado.`); }), 350);
  },
  colab(x) { u.colab = +x.i; u.logado = false; render(); $('#vista form input')?.focus(); },
  bater() { const c = EQUIPE[u.colab]; if (c.pontos.length > 3) return; u.novo = c.pontos.length; c.pontos.push(new Date().toTimeString().slice(0, 5)); render(); avisar('Hora registrada'); },
  'rel-horas'() { const c = EQUIPE[u.colab]; janela('Relatório de horas', `<p>${esc(c.nome)}</p><ul class="itens num">${[1, 2, 3, 4, 5].map(i => `<li><span>${dia(haDias(i))}</span><b>${7 + i % 2}h${i % 2 ? '30' : '45'}</b></li>`).join('')}</ul>`); },
  'rel-pratos'() { const c = EQUIPE[u.colab], m = {}; todos().filter(p => p.colab === c.nome).forEach(p => p.itens.forEach(i => m[i.nome] = (m[i.nome] || 0) + i.q)); janela('Pratos produzidos', `<p>${esc(c.nome)}, últimos 30 dias</p><ul class="itens num">${Object.entries(m).sort((a, b) => b[1] - a[1]).map(([n, q]) => `<li><span>${n}</span><b>${q}</b></li>`).join('') || '<li>Nada produzido ainda.</li>'}</ul>`); },
  pausa(x) { prod(+x.id).pausa = x.v || undefined; render(); avisar(x.v ? x.v === 'hoje' ? 'Pausado só por hoje' : 'Pausado até você reativar' : 'De volta ao cardápio'); },
  'pausa-cat'(x) { const c = CATEGORIAS.find(c => c.id === x.id); c.pausa = !c.pausa; render(); },
  ordem() { janela('Ordem das categorias', `<form class="form" data-form="ordem">${[...CATEGORIAS].sort((a, b) => a.posicao - b.posicao).map(c => `<label class="chave">${c.nome}<span><input class="entrada pos" style="appearance:auto;height:auto;border-radius:.8rem;background:#fff" name="${c.id}" type="number" min="1" value="${c.posicao}" required></span></label>`).join('')}<button class="btn cheio">Salvar ordem</button></form>`); },
  cliente(x) { u.cli = +x.i; render(); },
  carimbar() { const c = clientes[u.cli]; u.novoC = c.datas.length; c.datas.push(new Date()); const n = c.datas.length; render(); avisar(PREMIOS[n] ? `${n}º carimbo! Prêmio liberado: ${PREMIOS[n]}` : `${n}º carimbo registrado`); },
  carimbo(x) { const d = clientes[u.cli].datas[x.i], n = +x.i + 1; avisar(d ? `${n}º carimbo: ${dia(d)} às ${hora(d)}` : PREMIOS[n] ? `${n}º carimbo: ${PREMIOS[n]}` : `${n}º carimbo ainda vazio`); },
  link() { avisar('Na versão final, abre o WhatsApp com o link do cartão'); },
  parabens(x) { const c = clientes[x.i]; janela(`Aniversário de ${esc(c.nome.split(' ')[0])}`, `<form class="form" data-form="parabens" data-i="${x.i}"><label class="campo">Sobremesa de presente<select name="s">${RECOMPENSAS.map(r => `<option>${r.nome}</option>`).join('')}</select></label><p class="bloco" id="msg-aniv"></p><button class="btn cheio">Marcar como enviada</button></form>`); mensagem(); },
  recomp(x) { const r = RECOMPENSAS.find(r => r.id == x.id); r.ativo = !r.ativo; render(); },
  resgate(x) { resgates[x.i].ok = true; render(); avisar('Entrega da recompensa registrada'); },
  salvar() { avisar('Salvo na demonstração'); },
  'ir-relatorios'() { location.hash = 'relatorios'; }, 'ir-pontos'() { location.hash = 'pontos'; },
  fechamento() { const ps = pedidos; janela('Fechamento do dia', `<p class="grande num">${reais(ps.reduce((s, p) => s + p.valor + p.taxa, 0))}</p><ul class="itens num">${['Mesa', 'Delivery', 'Retirada'].map(t => `<li><span>${t}</span><b>${reais(ps.filter(p => p.tipo === t).reduce((s, p) => s + p.valor + p.taxa, 0))}</b></li>`).join('')}</ul><p>${abertos().length} pedidos ainda abertos.</p>`); },
  cadastro() { janela('Colaboradores', `<ul class="lista-b">${EQUIPE.map(c => `<li><span class="inicial">${esc(c.nome[0])}</span>${esc(c.nome)}</li>`).join('')}</ul><form class="form" data-form="cadastro"><label class="campo">Nome<input name="nome" required maxlength="40" autocomplete="off"></label><label class="campo">Senha<input name="senha" type="password" required autocomplete="new-password"></label><button class="btn cheio">Cadastrar colaborador</button></form>`); },
};
function mensagem() { const f = $('[data-form=parabens]'); if (f) $('#msg-aniv').textContent = `Feliz aniversário, ${clientes[f.dataset.i].nome.split(' ')[0]}! Hoje tem ${f.s.value} de presente para você na CremoDolci, e seus amigos ganham 10% de desconto.`; }

document.addEventListener('click', e => {
  const s = e.target.closest('[data-set]'), a = e.target.closest('[data-act]');
  if (s) { u[s.dataset.set] = s.dataset.v; render(); $(`[data-set="${s.dataset.set}"][data-v="${s.dataset.v}"]`)?.focus({ preventScroll: true }); }
  else if (a) acoes[a.dataset.act](a.dataset, a);
});
document.addEventListener('submit', e => {
  const f = e.target, k = f.dataset.form; if (!k) return; e.preventDefault();
  if (k === 'entrar') { u.logado = true; return render(true); }
  if (k === 'cadastro') { const nome = f.nome.value.trim(); if (!nome) return; EQUIPE.push({ nome, pontos: [] }); acoes.cadastro(); return avisar(`${nome} entrou na equipe`); }
  fecharDialogo(J);
  if (k === 'transferir') { const num = f.num.value, op = f.op.value; setTimeout(() => sairLinha(f.dataset.n, () => { const p = pedido(f.dataset.n); p.comanda = num; p.operador = op; imprimir('painel', `Pedido ${p.n} está na comanda ${num}.`); }), 200); }
  if (k === 'entregar') { const p = pedido(f.dataset.n); setTimeout(() => sairLinha(p.n, () => { p.st = 'entregue'; p.operador = f.op.value; avisar(`Entrega do pedido ${p.n} registrada às ${hora(new Date())}`); }), 200); }
  if (k === 'manual') { MANUAIS['m' + f.dataset.id] = $$('input', f).map(i => i.value); avisar('Manual salvo'); }
  if (k === 'ordem') { CATEGORIAS.forEach(c => c.posicao = +f[c.id].value); u.card = 'categorias'; render(); avisar('Nova ordem salva'); }
  if (k === 'parabens') { clientes[f.dataset.i].parab = true; render(); avisar('Cliente marcado e movido para o fim da lista'); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'busca-cli') { u.cliQ = t.value; $('#lista-cli').innerHTML = listaCli(); }
  if (t.id === 'rel-q') { u.relQ = t.value; $('#rel-res').innerHTML = vendas(); }
  if (t.id === 'rel-d') { u.relDias = +t.value; $('#rel-res').innerHTML = vendas(); }
  if (t.id === 'regra') { u.regra = +t.value; $('#regra-v').textContent = u.regra; $('#regra-ex').textContent = `Um pedido de R$ 50,00 rende ${50 * u.regra} pontos.`; }
  if (t.dataset.cfg) cfg[t.dataset.cfg] = t.checked;
  if (t.dataset.comp) GRUPOS[t.dataset.comp].opcoes[t.dataset.i].pausado = !t.checked;
  if (t.name === 's') mensagem();
});
navegar();
