/* script.js */

/* script.js */

let tarefas =
JSON.parse(
    localStorage.getItem("tarefas")
) || [];

function AdicionarTarefa() {

    let tarefa =
    document.getElementById("tarefa").value;

    let categoria =
    document.getElementById("categoria").value;

    if (tarefa == "") {

        alert("Digite uma tarefa!");

        return;
    }

    let novaTarefa = {

        categoria: categoria,
        descricao: tarefa

    };

    tarefas.push(novaTarefa);

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

    carregarTarefas();

    document.getElementById("tarefa").value = "";

}

function carregarTarefas() {

    let lista =
    document.getElementById("listaTarefas");

    lista.innerHTML = "";

    for (let i = 0; i < tarefas.length; i++) {

        lista.innerHTML +=
            "<li>["
            + tarefas[i].categoria
            + "] "
            + tarefas[i].descricao
            + "</li>";

    }

}

/* Funções de teste */

function salvarTeste() {

    localStorage.setItem(
        "curso",
        "CCNA 200-301"
    );

    alert("Salvo!");

}

function lerTeste() {

    let valor =
    localStorage.getItem("curso");

    alert(valor);

}

/* Carrega as tarefas ao abrir a página */

carregarTarefas();