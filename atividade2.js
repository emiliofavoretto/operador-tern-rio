//ativi 1
const nomes = ["alice", "bruno", "carla", "daniel"];
const nomesMaiusculos = nomes.map(mai => mai.toLocaleUpperCase());
console.log(nomesMaiusculos);

// ativ 2
const numeros = [12, 5, 8, 130, 44, 3, 9];
const numerosPares = numeros.filter(numeros => numeros % 2 === 0);
console.log(numerosPares);

//ativ 3
const precos = [29.9, 50.0, 10.5, 100.0];
const total = precos.reduce((soma, precos) => precos + soma, 0);
console.log(total);

//ativ 4
const usuarios = [
    { id: 1, nome: "João", email: "joao@email.com" },
    { id: 2, nome: "Maria", email: "maria@email.com" },
    { id: 3, nome: "José", email: "jose@email.com" }
];
const nomesUsuarios = usuarios.map(nom => nom.nome);
console.log(nomesUsuarios);

// ativ 5
const tarefas = [
    { id: 1, descricao: "Estudar React", concluida: true },
    { id: 2, descricao: "Configurar Webpack", concluida: false },
    { id: 3, descricao: "Entender Reduce", concluida: false }
];

const tarefasPendentes = tarefas.filter(tarefas => !tarefas.concluida);
console.log(tarefasPendentes);

//ativ 6
const produtos = [
    { id: 1, nome: "Teclado" },
    { id: 2, nome: "Mouse" },
    { id: 3, nome: "Monitor" }
];
const idParaRemover = 2;

const produtosAtualizados = produtos.filter(produtos => produtos.id !== idParaRemover);
console.log(produtosAtualizados);

//ativ 7
const alunos = [
    { nome: "Ana", nota: 8.5 },
    { nome: "Beto", nota: 5.0 },
    { nome: "Caio", nota: 7.0 }
];

const alunosComStatus = alunos.map(aluno => ({
    ...aluno,
    aprovado: aluno.nota >= 7
}));

console.log(alunosComStatus);

//atv 8
const clientes = [
    { nome: "Lucas", email: "lucas@test.com", ativo: true },
    { nome: "Julia", email: "julia@test.com", ativo: false },
    { nome: "Marcos", email: "marcos@test.com", ativo: true }
];

const emailsAtivos =
    clientes.filter(clientes => clientes.ativo);
clientes.map(clientes => clientes.email);
console.log(emailsAtivos);

//ativ 9
const carrinho = [
    { produto: "Notebook", preco: 4500.0, quantidade: 1 },
    { produto: "Mouse", preco: 150.0, quantidade: 2 },
    { produto: "Teclado", preco: 300.0, quantidade: 1 }
];

const totalCarrinho = carrinho.reduce((total, carrinho) => total + carrinho.preco, 0);
console.log(totalCarrinho);

//atvi 10
const desenvolvedores = [
    { nome: "Carlos", nivel: "Junior" },
    { nome: "Fernanda", nivel: "Senior" },
    { nome: "Ricardo", nivel: "Pleno" },
    { nome: "Elisa", nivel: "Junior" },
    { nome: "Gustavo", nivel: "Pleno" }
];

const contagemNiveis = desenvolvedores.reduce((acumulador, dev) => {

    if (!acumulador[dev.nivel]) {
        acumulador[dev.nivel] = 0;
    }


    acumulador[dev.nivel]++;

    return acumulador;
}, {});

console.log(contagemNiveis);
