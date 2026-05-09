// Seleciona o botão pelo ID
const botao = document.getElementById('botaoCor');

// Função para gerar uma cor hexadecimal aleatória
function gerarCorAleatoria() {
    const letras = '0123456789ABCDEF';
    let cor = '#';
    for (let i = 0; i < 6; i++) {
        cor += letras[Math.floor(Math.random() * 16)];
    }
    return cor;
}

// Adiciona o evento de clique ao botão
botao.addEventListener('click', function() {
    const novaCor = gerarCorAleatoria();
    
    // Altera a cor de fundo do body
    document.body.style.backgroundColor = novaCor;
    
    console.log("Cor alterada para: " + novaCor);
});