// Inicializa a variável que guarda o valor do contador
let contador = 0;

// Seleciona os elementos do HTML que vamos usar
const valorTexto = document.getElementById('valor');
const botaoDiminuir = document.getElementById('btn-diminuir');
const botaoZerar = document.getElementById('btn-zerar');
const botaoAumentar = document.getElementById('btn-aumentar');

// Função para atualizar a cor do texto (opcional, para dar um charme)
function atualizarCor() {
    if (contador > 0) {
        valorTexto.style.color = "#2ecc71"; // Verde
    } else if (contador < 0) {
        valorTexto.style.color = "#e74c3c"; // Vermelho
    } else {
        valorTexto.style.color = "#2c3e50"; // Cinza escuro
    }
}

// Evento para o botão Aumentar
botaoAumentar.addEventListener('click', () => {
    contador++;
    valorTexto.textContent = contador;
    atualizarCor();
});

// Evento para o botão Diminuir
botaoDiminuir.addEventListener('click', () => {
    contador--;
    valorTexto.textContent = contador;
    atualizarCor();
});

// Evento para o botão Zerar
botaoZerar.addEventListener('click', () => {
    contador = 0;
    valorTexto.textContent = contador;
    atualizarCor();
});