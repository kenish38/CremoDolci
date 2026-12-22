/* DADOS DE EXEMPLO: nomes, preços, horários e contatos são fictícios. */
const SABORES = [
  { id: 'morango', nome: 'Morango', bg: '#ffa9bd', tinta: '#7d0a33', ing: 'morango', frase: 'Azedinho no começo, doce no final.' },
  { id: 'pistache', nome: 'Pistache', bg: '#c9e265', tinta: '#2f4708', ing: 'pistache', frase: 'Castanha tostada, cremosa, com pedacinho no meio.' },
  { id: 'manga', nome: 'Manga', bg: '#ffc233', tinta: '#742700', ing: 'manga', frase: 'Verão inteiro dentro de uma bola.' },
  { id: 'acai', nome: 'Açaí', bg: '#c39bf2', tinta: '#35104f', ing: 'acai', frase: 'Roxo até na língua. Pode mostrar.' },
  { id: 'flocos', nome: 'Flocos', bg: '#8ed6f5', tinta: '#0b3a56', ing: 'choco', frase: 'O chocolate faz crec. O creme abraça.' },
  { id: 'limao', nome: 'Limão', bg: '#f0ee4e', tinta: '#3f4a00', ing: 'limao', frase: 'Aquele arrepio bom de quem pediu limão.' },
  { id: 'choco', nome: 'Chocolate', bg: '#ff9d6b', tinta: '#4a1703', ing: 'choco', frase: 'Escuro, denso, sem pressa de derreter.' },
  { id: 'creme', nome: 'Creme', bg: '#ffdf7e', tinta: '#6b3000', ing: 'creme', frase: 'Combina com tudo. Principalmente com mais uma bola.' },
];
const CATEGORIAS = [
  { id: 'gelatos', nome: 'Gelatos', posicao: 1, img: 'dupla', fundo: '#ffa9bd' },
  { id: 'acai', nome: 'Açaí', posicao: 2, img: 'acai1', fundo: '#d9bdf8' },
  { id: 'tacas', nome: 'Taças e sobremesas', posicao: 3, img: 'taca', fundo: '#8ed6f5' },
  { id: 'shakes', nome: 'Milk-shakes', posicao: 4, img: 'shake1', fundo: '#ffdf7e' },
  { id: 'picoles', nome: 'Picolés', posicao: 5, img: 'picole2', fundo: '#8fe0cf' },
];
const PRODUTOS = [
  { id: 1, cat: 'gelatos', nome: 'Casquinha simples', desc: 'Uma bola generosa. O sabor é com você.', preco: 12, tipo: 'casquinha', img: 'simples', fundo: '#ffa9bd', grupos: ['sabor1', 'cobertura'] },
  { id: 2, cat: 'gelatos', nome: 'Casquinha dupla', desc: 'Para quem não consegue escolher um só.', preco: 18, tipo: 'casquinha', img: 'dupla', fundo: '#c9e265', grupos: ['sabor2', 'cobertura'] },
  { id: 3, cat: 'gelatos', nome: 'Pote 500 ml', desc: 'Três sabores no congelador. Dura até amanhã, talvez.', preco: 38, tipo: 'pote', img: 'pote', fundo: '#ffc233', grupos: ['sabor3'] },
  { id: 4, cat: 'acai', nome: 'Açaí 300 ml', desc: 'Banana, morango e granola fazendo crec.', preco: 19, tipo: 'acai', img: 'acai1', fundo: '#d9bdf8', grupos: ['extras'] },
  { id: 5, cat: 'acai', nome: 'Açaí 500 ml', desc: 'O mesmo, com espaço para duas colheres.', preco: 27, tipo: 'acai', img: 'acai2', fundo: '#ffb0c2', grupos: ['extras'] },
  { id: 6, cat: 'tacas', nome: 'Taça gourmet', desc: 'Três bolas, calda e a cereja que todo mundo disputa.', preco: 32, tipo: 'taca', img: 'taca', fundo: '#8ed6f5', grupos: ['sabor3', 'cobertura'] },
  { id: 7, cat: 'tacas', nome: 'Brownie com gelato', desc: 'Morno embaixo, gelado em cima. Corre que derrete.', preco: 26, tipo: 'brownie', img: 'brownie', fundo: '#ffbf8f', grupos: ['sabor1'] },
  { id: 8, cat: 'shakes', nome: 'Milk-shake de morango', desc: 'Rosa, gelado e grosso de puxar no canudo.', preco: 22, tipo: 'shake', img: 'shake1', fundo: '#ffdf7e', grupos: ['extras'] },
  { id: 9, cat: 'shakes', nome: 'Milk-shake de chocolate', desc: 'Chocolate no copo, no granulado e no bigode.', preco: 22, tipo: 'shake', img: 'shake2', fundo: '#ffa9bd', grupos: ['extras'] },
  { id: 10, cat: 'shakes', nome: 'Milk-shake de pistache', desc: 'Pistache batido, com mais pistache por cima.', preco: 26, tipo: 'shake', img: 'shake3', fundo: '#c3b1ff', grupos: ['extras'], pausa: 'hoje' },
  { id: 11, cat: 'picoles', nome: 'Picolé de manga', desc: 'Morde ou deixa derreter?', preco: 9, tipo: 'picole', img: 'picole1', fundo: '#8fe0cf', grupos: [] },
  { id: 12, cat: 'picoles', nome: 'Picolé de morango com chocolate', desc: 'Quebra o chocolate e chega no morango.', preco: 11, tipo: 'picole', img: 'picole2', fundo: '#ffd24d', grupos: [] },
];
const op = (nome, preco = 0) => ({ nome, preco });
const listaSabores = SABORES.map(s => op(s.nome));
const GRUPOS = {
  sabor1: { nome: 'Sabor', min: 1, max: 1, opcoes: listaSabores },
  sabor2: { nome: 'Sabores', min: 1, max: 2, opcoes: listaSabores },
  sabor3: { nome: 'Sabores', min: 1, max: 3, opcoes: listaSabores },
  cobertura: { nome: 'Cobertura', min: 0, max: 1, opcoes: [op('Chocolate', 2), op('Caramelo', 2), op('Morango', 2)] },
  extras: { nome: 'Complementos', min: 0, max: 4, opcoes: [op('Leite em pó', 3), op('Paçoca', 3), op('Granola', 2), op('Leite condensado', 3), op('Morango', 4), { ...op('Castanhas', 5), pausado: true }] },
};
const RECOMPENSAS = [
  { id: 1, nome: 'Casquinha especial', pontos: 200, img: 'simples', fundo: '#ffa9bd', ativo: true },
  { id: 2, nome: 'Pote 500 ml', pontos: 250, img: 'pote', fundo: '#ffc233', ativo: true },
  { id: 3, nome: 'Brownie com gelato', pontos: 400, img: 'brownie', fundo: '#8ed6f5', ativo: true },
];
const PREMIOS = { 3: '10% de desconto', 7: 'Sobremesa especial', 10: 'Produto grátis' };
/* 0 = domingo; [abre, fecha] */
const HORARIOS = { 0: [13, 22], 1: null, 2: [13, 22], 3: [13, 22], 4: [13, 22], 5: [13, 23], 6: [13, 23] };
