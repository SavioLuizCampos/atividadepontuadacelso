const botao = document.getElementById("btnMensagem");

botao.addEventListener("click", function() {
  alert("Bem-vindo ao meu portfólio!");
});

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  alert("Mensagem enviada com sucesso!");
});