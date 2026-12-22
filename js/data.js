/* DADOS DE EXEMPLO: nomes, preços, horários e contatos são fictícios. */
const SABORES = [
  { id: 'morango', nome: 'Morango', cor: '#ea6283' }, { id: 'chocolate', nome: 'Chocolate', cor: '#6a3822' },
  { id: 'pistache', nome: 'Pistache', cor: '#a9bd62', pintas: '#6f8436' }, { id: 'creme', nome: 'Creme', cor: '#f8e2ac' },
  { id: 'flocos', nome: 'Flocos', cor: '#fbf1df', pintas: '#4a2214' }, { id: 'manga', nome: 'Manga', cor: '#f8b02e' },
  { id: 'limao', nome: 'Limão', cor: '#dbe58a' }, { id: 'acai', nome: 'Açaí', cor: '#5b2c5e' },
];
const CATEGORIAS = [
  { id: 'gelatos', nome: 'Gelatos', posicao: 1, tipo: 'casquinha', cores: ['#ea6283'] },
  { id: 'acai', nome: 'Açaí', posicao: 2, tipo: 'acai', cores: ['#5b2c5e'] },
  { id: 'tacas', nome: 'Taças e sobremesas', posicao: 3, tipo: 'taca', cores: ['#f8e2ac', '#ea6283', '#6a3822'] },
  { id: 'shakes', nome: 'Milk-shakes', posicao: 4, tipo: 'shake', cores: ['#ea6283'] },
  { id: 'picoles', nome: 'Picolés', posicao: 5, tipo: 'picole', cores: ['#f8b02e'] },
];
const PRODUTOS = [
  { id: 1, cat: 'gelatos', nome: 'Casquinha simples', desc: 'Uma bola do sabor que você quiser.', preco: 12, tipo: 'casquinha', cores: ['#ea6283'], fundo: '#fbd3dc', grupos: ['sabor1', 'cobertura'] },
  { id: 2, cat: 'gelatos', nome: 'Casquinha dupla', desc: 'Duas bolas, um sabor em cada ou o mesmo nas duas.', preco: 18, tipo: 'casquinha', cores: ['#a9bd62', '#f8e2ac'], fundo: '#e4ebc2', grupos: ['sabor2', 'cobertura'] },
  { id: 3, cat: 'gelatos', nome: 'Pote 500 ml', desc: 'Para levar para casa, com até três sabores.', preco: 38, tipo: 'pote', cores: ['#6a3822', '#ea6283', '#f8b02e'], fundo: '#ffd9b5', grupos: ['sabor3'] },
  { id: 4, cat: 'acai', nome: 'Açaí 300 ml', desc: 'Açaí cremoso com banana, morango e granola.', preco: 19, tipo: 'acai', cores: ['#5b2c5e'], fundo: '#e2d0e6', grupos: ['extras'] },
  { id: 5, cat: 'acai', nome: 'Açaí 500 ml', desc: 'O mesmo açaí, no tamanho para dividir. Ou não.', preco: 27, tipo: 'acai', cores: ['#4a2350'], fundo: '#f8dfa9', grupos: ['extras'] },
  { id: 6, cat: 'tacas', nome: 'Taça gourmet', desc: 'Três bolas, calda de chocolate, canudo de wafer e cereja.', preco: 32, tipo: 'taca', cores: ['#f8e2ac', '#ea6283', '#a9bd62'], fundo: '#f7bfa0', grupos: ['sabor3', 'cobertura'] },
  { id: 7, cat: 'tacas', nome: 'Brownie com gelato', desc: 'Brownie morno, uma bola de creme e calda quente.', preco: 26, tipo: 'brownie', cores: ['#f8e2ac'], fundo: '#e3c4a4', grupos: ['sabor1'] },
  { id: 8, cat: 'shakes', nome: 'Milk-shake de morango', desc: 'Batido com gelato de morango, com chantilly.', preco: 22, tipo: 'shake', cores: ['#ea6283'], fundo: '#fbd3dc', grupos: ['extras'] },
  { id: 9, cat: 'shakes', nome: 'Milk-shake de chocolate', desc: 'Gelato de chocolate, chantilly e calda.', preco: 22, tipo: 'shake', cores: ['#7d4630'], fundo: '#f8dfa9', grupos: ['extras'] },
  { id: 10, cat: 'shakes', nome: 'Milk-shake de pistache', desc: 'Para quem gosta de menos doce e mais castanha.', preco: 26, tipo: 'shake', cores: ['#a9bd62'], fundo: '#e4ebc2', grupos: ['extras'], pausa: 'hoje' },
  { id: 11, cat: 'picoles', nome: 'Picolé de manga', desc: 'Fruta batida, sem leite.', preco: 9, tipo: 'picole', cores: ['#f8b02e', '#ea6a1e'], fundo: '#ffe2ad', grupos: [] },
  { id: 12, cat: 'picoles', nome: 'Picolé de morango com chocolate', desc: 'Morango por dentro, casquinha de chocolate no topo.', preco: 11, tipo: 'picole', cores: ['#ea6283', '#5a2c1a'], fundo: '#fbd3dc', grupos: [] },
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
  { id: 1, nome: 'Casquinha especial', pontos: 200, tipo: 'casquinha', cores: ['#ea6283', '#f8e2ac'], ativo: true },
  { id: 2, nome: 'Pote 500 ml', pontos: 250, tipo: 'pote', cores: ['#6a3822', '#ea6283', '#f8b02e'], ativo: true },
  { id: 3, nome: 'Brownie com gelato', pontos: 400, tipo: 'brownie', cores: ['#f8e2ac'], ativo: true },
];
const PREMIOS = { 3: '10% de desconto', 7: 'Sobremesa especial', 10: 'Produto grátis' };
/* 0 = domingo; [abre, fecha] */
const HORARIOS = { 0: [13, 22], 1: null, 2: [13, 22], 3: [13, 22], 4: [13, 22], 5: [13, 23], 6: [13, 23] };
