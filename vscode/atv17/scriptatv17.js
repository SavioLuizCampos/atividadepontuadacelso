function calcularResultado() {
    // Pega os valores digitados e converte para números decimais
    let nota1 = parseFloat(document.getElementById('nota1').value);
    let nota2 = parseFloat(document.getElementById('nota2').value);
    let areaResultado = document.getElementById('resultado');

    // Validação: verifica se os campos estão vazios ou não são números
    if (isNaN(nota1) || isNaN(nota2)) {
        areaResultado.innerHTML = "Por favor, digite as duas notas.";
        areaResultado.style.color = "orange";
        return; // Interrompe a função aqui
    }

    // Validação: verifica se as notas estão entre 0 e 10
    if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
        areaResultado.innerHTML = "As notas devem ser entre 0 e 10.";
        areaResultado.style.color = "orange";
        return;
    }

    // Calcula a média
    let media = (nota1 + nota2) / 2;

    // Verifica se foi aprovado (média >= 7) ou reprovado
    if (media >= 7) {
        areaResultado.innerHTML = `Média: ${media.toFixed(1)} <br> Situação: APROVADO!`;
        areaResultado.style.color = "green";
    } else {
        areaResultado.innerHTML = `Média: ${media.toFixed(1)} <br> Situação: REPROVADO.`;
        areaResultado.style.color = "red";
    }
}