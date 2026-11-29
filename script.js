/* scrip.js */

function AdicionarTarefa(){

    let tarefa = document.getElementById("tarefa").value;
    let categoria = document.getElementById("categoria").value;
                
    if(tarefa == ""){

        alert("Digite um tarefa!")
         return;
    }

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML += "<li>[" + categoria + "] " + tarefa + "</li>";
                
    document.getElementById("tarefa").value = "";

}