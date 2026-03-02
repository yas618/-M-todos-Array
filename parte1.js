// EXERCÍCIO 1 — Padronizar nomes para MAIÚSCULO

const nomes = ["alice", "bruno", "carla", "daniel"];
const nomesMaiusculos = nomes.map(nome => nome.toUpperCase());
console.log("Exercício 1:", nomesMaiusculos);


// EXERCÍCIO 2 — Filtrar apenas números pares

const numeros = [12, 5, 8, 130, 44, 3, 9];
const numerosPares = numeros.filter(numero => numero % 2 === 0);
console.log("Exercício 2:", numerosPares);


// EXERCÍCIO 3 — Somar valores do array

const precos = [29.9, 50.0, 10.5, 100.0];
const total = precos.reduce((acumulador, preco) => acumulador + preco, 0);
console.log("Exercício 3:", total);


// EXERCÍCIO 4 — Extrair apenas os nomes dos usuários

const usuarios = [
  { id: 1, nome: "João", email: "joao@email.com" },
  { id: 2, nome: "Maria", email: "maria@email.com" },
  { id: 3, nome: "José", email: "jose@email.com" }
];
const nomesUsuarios = usuarios.map(usuario => usuario.nome);
console.log("Exercício 4:", nomesUsuarios);


// EXERCÍCIO 5 — Filtrar tarefas pendentes

const tarefas = [
  { id: 1, descricao: "Estudar React", concluida: true },
  { id: 2, descricao: "Configurar Webpack", concluida: false },
  { id: 3, descricao: "Entender Reduce", concluida: false }
];
const tarefasPendentes = tarefas.filter(tarefa => !tarefa.concluida);
console.log("Exercício 5:", tarefasPendentes);


//  EXERCÍCIO 6 — Remover item sem alterar array original

const produtos = [
  { id: 1, nome: "Teclado" },
  { id: 2, nome: "Mouse" },
  { id: 3, nome: "Monitor" }
];
const idParaRemover = 2;
const produtosAtualizados = produtos.filter(
  produto => produto.id !== idParaRemover
);
console.log("Exercício 6:", produtosAtualizados);



//  EXERCÍCIO 7 — Adicionar propriedade "aprovado"

const alunos = [
  { nome: "Ana", nota: 8.5 },
  { nome: "Beto", nota: 5.0 },
  { nome: "Caio", nota: 7.0 }
];
const alunosComStatus = alunos.map(aluno => ({
  ...aluno,
  aprovado: aluno.nota >= 7
}));
console.log("Exercício 7:", alunosComStatus);



// EXERCÍCIO 8 — Filtrar ativos e pegar emails

const clientes = [
  { nome: "Lucas", email: "lucas@test.com", ativo: true },
  { nome: "Julia", email: "julia@test.com", ativo: false },
  { nome: "Marcos", email: "marcos@test.com", ativo: true }
];
const emailsAtivos = clientes
  .filter(cliente => cliente.ativo)
  .map(cliente => cliente.email);
console.log("Exercício 8:", emailsAtivos);


// EXERCÍCIO 9 — Total do carrinho (preço × quantidade)

const carrinho = [
  { produto: "Notebook", preco: 4500.0, quantidade: 1 },
  { produto: "Mouse", preco: 150.0, quantidade: 2 },
  { produto: "Teclado", preco: 300.0, quantidade: 1 }
];
const totalCarrinho = carrinho.reduce(
  (total, item) => total + item.preco * item.quantidade,
  0
);
console.log("Exercício 9:", totalCarrinho);



// EXERCÍCIO 10 — Agrupar desenvolvedores por nível

const desenvolvedores = [
  { nome: "Carlos", nivel: "Junior" },
  { nome: "Fernanda", nivel: "Senior" },
  { nome: "Ricardo", nivel: "Pleno" },
  { nome: "Elisa", nivel: "Junior" },
  { nome: "Gustavo", nivel: "Pleno" }
];

const contagemNiveis = desenvolvedores.reduce((acc, dev) => {
  acc[dev.nivel] = (acc[dev.nivel] || 0) + 1;
  return acc;
}, {});

console.log("Exercício 10:", contagemNiveis);