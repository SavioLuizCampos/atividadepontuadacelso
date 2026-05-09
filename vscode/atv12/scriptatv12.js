// Pede para o usuário digitar a idade
let idade = prompt("Por favor, digite a sua idade:");

// Converte o valor digitado para um número inteiro
let idadeNumero = parseInt(idade);

// Verifica se o usuário realmente digitou um número válido
if (isNaN(idadeNumero)) {
    alert("Erro: Por favor, digite apenas números.");
} else {
    // Verifica se é maior ou menor de idade (considerando 18 anos no Brasil)
    if (idadeNumero >= 18) {
        alert("Você tem " + idadeNumero + " anos. Você é MAIOR de idade.");
    } else {
        alert("Você tem " + idadeNumero + " anos. Você é MENOR de idade.");
    }
}