// Seleciona o botão e o corpo da página (body)
const botaoAlternar = document.getElementById('btn-tema');
const corpoDaPagina = document.body;

// Adiciona o evento de clique no botão
botaoAlternar.addEventListener('click', function() {
    // O comando "toggle" adiciona a classe se ela não existir, ou remove se ela já existir
    corpoDaPagina.classList.toggle('tema-escuro');
});