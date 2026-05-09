function adicionarTarefa() {
    // 1. Seleciona o campo de texto e a lista no HTML
    const input = document.getElementById('inputTarefa');
    const lista = document.getElementById('listaDeTarefas');
    
    // 2. Pega o valor que o usuário digitou
    const textoDaTarefa = input.value;

    // 3. Verifica se o usuário não tentou adicionar uma tarefa em branco
    if (textoDaTarefa.trim() === "") {
        alert("Por favor, digite uma tarefa antes de adicionar!");
        return; // Para a execução da função aqui
    }

    // 4. Cria um novo elemento de lista (<li>)
    const novoItem = document.createElement('li');
    
    // 5. Coloca o texto digitado dentro desse novo elemento
    novoItem.textContent = textoDaTarefa;

    // 6. Adiciona o novo item dentro da lista (<ul>) no HTML
    lista.appendChild(novoItem);

    // 7. Limpa o campo de texto e devolve o foco para ele
    input.value = "";
    input.focus();
}