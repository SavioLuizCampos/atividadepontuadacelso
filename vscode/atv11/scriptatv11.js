function somar() {
    // Pega o que o usuário digitou
    let num1 = document.getElementById('valor1').value;
    let num2 = document.getElementById('valor2').value;

    // Converte os textos para números decimais
    let n1 = parseFloat(num1);
    let n2 = parseFloat(num2);

    // Verifica se os valores são válidos (não são letras ou vazios)
    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById('resultado').innerHTML = "Digite dois números!";
        return;
    }

    // Faz a conta e mostra na tela
    let total = n1 + n2;
    document.getElementById('resultado').innerHTML = "Resultado: " + total;
}