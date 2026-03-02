// atividade 1
const idade = 18;
const resultado = idade >=  18 ? 'maior de idade' : 'menor de idade';
console.log(resultado)

// atividade 2  numero % 2 === 0
const verificarParImpar = (num) => (num % 2 === 0 ? "Par" : "Ímpar");
console.log(verificarParImpar(7));

// atividade 3
const nota = 6.5;

const situacao = nota >= 7 ? 'Aprovado' : nota >= 5 ? 'recuperação' : 'Reprovado';
console.log(situacao)

// ativiade 4
const valorCompra = 120;
const valorFinal = valorCompra >= 100 ? ( valorCompra ? valorCompra % 0.1 : 'desconto') : 'não aplicar condição'

console.log(valorFinal)

// atividade 5

const logado = false;
const logadoSim = logado == true ? 'Bem-Vindo' : 'Faça login para continuar'

console.log(logadoSim)
