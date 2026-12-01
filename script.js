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
        descricao: tarefa,
        concluida: false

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

            "<li class='" +
             (tarefas[i].concluida ? "concluida" : "")
            + "'>"
            + (tarefas[i].concluida ? "✅ " : "☐ ")
            + "["
            + tarefas[i].categoria
            + "] "
            + tarefas[i].descricao
            + " <button onclick='ConcluirTarefa(" + i + ")'>Concluir</button>"
            + " <button onclick='ExcluirTarefa(" + i + ")'>Excluir</button>"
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

function ExcluirTarefa(indice){

    tarefas.splice(indice, 1);

    localStorage.setItem("tarefas", JSON.stringify(tarefas)
    );
    carregarTarefas();
}

function ConcluirTarefa(indice){

    tarefas[indice].concluida = true;

    localStorage.setItem("tarefas", JSON.stringify(tarefas)
    );
    carregarTarefas();
}

/* Carrega as tarefas ao abrir a página */

carregarTarefas();