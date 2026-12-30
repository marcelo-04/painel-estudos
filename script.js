/* script.js */

let tarefas =
JSON.parse(
    localStorage.getItem("tarefas")
) || [];

let indiceEdicao = null;

function AdicionarTarefa() {

    let tarefa =
        document.getElementById("tarefa").value;

    let categoria =
        document.getElementById("categoria").value;

    let prioridade =
        document.getElementById("prioridade").value;

    let dataVencimento = 
        document.getElementById("dataVencimento").value;

    if (tarefa == "") {

        alert("Digite uma tarefa!");

        return;
    }

    let novaTarefa = {
        categoria: categoria,
        descricao: tarefa,
        prioridade: prioridade,
        dataVencimento: dataVencimento,
        concluida: false
    };

    if (indiceEdicao !== null) {
        // Atualizar tarefa existente
        tarefas[indiceEdicao] = {
            ...tarefas[indiceEdicao],
            categoria: categoria,
            descricao: tarefa,
            prioridade: prioridade,
            dataVencimento: dataVencimento
        };
        indiceEdicao = null;

        document.getElementById("btnAdicionar").innerText = "Adicionar";
        document.getElementById("btnCancelar").style.display = "none";

    } else {
        //Cadastrar nova tarefa
        tarefas.push(novaTarefa);
    }

    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );

    carregarTarefas();

    document.getElementById("tarefa").value = "";
    document.getElementById("dataVencimento").value = "";

}

function carregarTarefas() {

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";

    let filtro = document.getElementById("filtroCategoria").value;

    let pesquisa = document.getElementById("pesquisa").value.toLowerCase();

    // BLOCO 1 - Definir a ordem das prioridades
    let ordemPrioridade = {
        "Alta": 1,
        "Média": 2,
        "Baixa": 3
    };

    // BLOCO 2 - Criar lista auxiliar preservando os índices
    let tarefasOrdenadas = tarefas.map((tarefa, indice) => {
        return {
            tarefa: tarefa,
            indiceOriginal: indice
        };
    });

    // BLOCO 3 - Ordenar as tarefas
    tarefasOrdenadas.sort((a, b) => {

        let prioridadeA =
            ordemPrioridade[a.tarefa.prioridade] || 4;
        let prioridadeB =
            ordemPrioridade[b.tarefa.prioridade] || 4;
        return prioridadeA - prioridadeB;
    });

    // BLOCO 4 - Percorrer a lista ordenada
    for (let i = 0; i < tarefasOrdenadas.length; i++) {

        let tarefaAtual = tarefasOrdenadas[i].tarefa;
        let indiceOriginal = tarefasOrdenadas[i].indiceOriginal;

        // Formatar data de Vencimento
        let dataFormatada = "";

        if (tarefaAtual.dataVencimento) {
            let partes = tarefaAtual.dataVencimento.split("-");
            dataFormatada = 
                partes[2] + "/" + partes[1] + "/" + partes[0];
        }

        // Verificar prazo da tarefa
        let statusPrazo = "";

        if (tarefaAtual.dataVencimento) {

            let hoje = new Date();
            let ano = hoje.getFullYear();
            let mes = String(hoje.getMonth() + 1).padStart(2, "0");
            let dia = String(hoje.getDate()).padStart(2, "0");
            let dataHoje = ano + "-" + mes + "-" + dia;

            if (tarefaAtual.concluida) {
                statusPrazo = "✅ Concluída";
            } else if (tarefaAtual.dataVencimento < dataHoje) {
                statusPrazo = "🔴 Atrasada";
            } else if (tarefaAtual.dataVencimento === dataHoje) {
                statusPrazo = "🟡 Vence hoje";
            } else {
                statusPrazo = "🟢 No prazo";
            }
        }

        // Definir a classe CSS conforme o prazo

        let classePrazo = "";

        if (!tarefaAtual.concluida) {

            if (statusPrazo === "🔴 Atrasada") {
                classePrazo = "atrasada";
            } else if (statusPrazo === "🟡 Vence hoje") {
                classePrazo = "vence-hoje";
            } else if (statusPrazo === "🟢 No prazo") {
                classePrazo = "no-prazo";
            }
        }

        // Filtrar por categoria
        if (
            filtro !== "TODOS" &&
            tarefaAtual.categoria !== filtro
        ) {
            continue;
        }

        // Filtrar pela pesquisa
        if (
            pesquisa !== "" &&
            !tarefaAtual.descricao.toLowerCase().includes(pesquisa)
        ) {
            continue;
        }

        // Verificar prioridade
        let iconePrioridade = "";

        if (tarefaAtual.prioridade === "Alta") {
            iconePrioridade = "🔴 Alta";
        } else if (tarefaAtual.prioridade === "Média") {
            iconePrioridade = "🟡 Média";
        } else if (tarefaAtual.prioridade === "Baixa") {
            iconePrioridade = "🟢 Baixa";
        } else {
            iconePrioridade = "⚪ Sem prioridade";
        }

        // Exibir tarefas
        lista.innerHTML +=

            "<li class='" +
            (tarefaAtual.concluida ? "concluida" : classePrazo)
            + "'>"
            + (tarefaAtual.concluida ? "✅ " : "☐ ")
            + iconePrioridade
            + " | ["
            + tarefaAtual.categoria
            + "] "

            + "<span class='" +
            (tarefaAtual.concluida ? "descricao-concluida" : "")
            + "'>"
            + tarefaAtual.descricao
            + "</span>"

            + (dataFormatada ? " | 📅 " + dataFormatada : "")
            + (statusPrazo ? " | " + statusPrazo : "")

            + (
                tarefaAtual.concluida
                ? " <button class='btn-reabrir' onclick='ReabrirTarefa(" + indiceOriginal + ")'> 🔄 Reabrir</button>"
                : " <button class='btn-concluir' onclick='ConcluirTarefa(" + indiceOriginal + ")'> ✅ Concluir</button>"
            )

            + " <button class='btn-editar' onclick='EditarTarefa(" + indiceOriginal + ")'> ✏️ Editar</button>"
            + " <button class='btn-excluir' onclick='ExcluirTarefa(" + indiceOriginal + ")'> 🗑️ Excluir</button>"
            + "</li>";
    }

    AtualizarEstatisticas();
    AtualizarEstatisticasCategoria();
    AtualizarAlertasVencimento();
}

function AtualizarEstatisticas() {

    console.log(tarefas);
    let total = tarefas.length;
    let concluidas = 0;

    for (let i = 0; i < tarefas.length; i++) {
        if (tarefas[i].concluida) {
            concluidas++;
        }
    }
    let pendentes = total - concluidas;

    document.getElementById("estatisticas").innerHTML =
        "<h3>📊 Estatísticas</h3>"
        + "<p>Total: " + total + "</p>"
        + "<p>✅ Concluídas: " + concluidas + "</p>"
        + "<p>⏳ Pendentes: " + pendentes + "</p>";
    
    AtualizarProgresso();

}

function AlternarTema() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("tema", "dark");
    } else {
        localStorage.setItem("tema", "light");
    }
    AtualizarBotaoTema();
}

if (localStorage.getItem("tema") == "dark") {
    document.body.classList.add("dark");
}

function AtualizarBotaoTema() {

    let botao =
    document.getElementById("btnTema");

    if (document.body.classList.contains("dark")) {
        botao.innerHTML = 
        "☀️ Tema Claro";
    } else {
        botao.innerHTML = 
        "🌙 Tema Escuro";
    }
}

function AtualizarProgresso() {

    let total = tarefas.length;
    let concluidas = 0;

    for ( let i = 0; i < tarefas.length; i++) {
        if (tarefas[i].concluida) {
            concluidas++;
        }
    }
    let porcentagem = 0;

    if (total > 0) {
        porcentagem = Math.round((concluidas / total) * 100);
    }
    document.getElementById("progresso").innerHTML =    

        "<h3>📈 Progresso</h3>"
        + "<div class='barra-progresso'>"
        + "<div class='preenchimento' style='width:"
        + porcentagem
        + "%'>"
        + porcentagem
        + "%"
        + "</div></div>";
}

function ExportarTarefas() {
    let dados = JSON.stringify(tarefas, null, 2);
    let arquivo = new Blob(
        [dados],
        {type: "application/json"}
    );

    let url = URL.createObjectURL(arquivo);
    let link = document.createElement("a");

    link.href = url;
    link.download = "tarefas.json";
    link.click();

    URL.revokeObjectURL(url);
}

async function ImportarTarefas(event) {

    let arquivo = event.target.files[0];

    if (!arquivo) {
        return;
    }

    try {

        let conteudo = await arquivo.text();
        let tarefasImportadas = JSON.parse(conteudo);

        // Verificar se o JSON contém uma lista
        if (!Array.isArray(tarefasImportadas)) {
            alert("Arquivo inválido! O JSON deve conter uma lista de tarefas.");
            return;
        }
        if (tarefasImportadas.length === 0) {
            alert("O arquivo JSON não contém tarefas para importar!");
            return;
        }

        // Validar cada tarefa
        let arquivoValido = tarefasImportadas.every(tarefa => {

            return (
                tarefa !== null &&
                typeof tarefa === "object" &&
                !Array.isArray(tarefa) &&
                typeof tarefa.categoria === "string" &&
                typeof tarefa.descricao === "string" &&
                tarefa.descricao.trim() !== "" &&
                typeof tarefa.concluida === "boolean" &&
                (
                    tarefa.prioridade === undefined ||
                    ["Alta", "Média", "Baixa"].includes(tarefa.prioridade)
                )
            );

        });

        if (!arquivoValido) {

            alert("Arquivo inválido! Existem tarefas com dados incorretos.");
            return;
        }

        // Confirmar antes de substituir
        let confirmar = confirm(
            "Deseja substituir suas tarefas atuais pelas tarefas do arquivo?"
        );

        if (!confirmar) {
            return;
        }
        // Atualizar o array
        tarefas = tarefasImportadas;

        // Salvar no navegador
        localStorage.setItem(
            "tarefas",
            JSON.stringify(tarefas)
        );
        // Atualizar a tela
        carregarTarefas();
        alert("Tarefas importadas com sucesso!");
    } catch (erro) {
        console.error("Erro ao importar:", erro);
        alert("Não foi possível importar o arquivo JSON.");

    } finally {
        // Permite selecionar novamente o mesmo arquivo
        event.target.value = "";
    }
}

function ConcluirTarefa(indice) {

    // Verificar se a tarefa existe
    if (!tarefas[indice]) {
        return;
    }

    // Marcar como concluída
    tarefas[indice].concluida = true;

    // Registrar a data e hora da conclusão
    tarefas[indice].dataConclusao = new Date().toISOString();

    // Salvar no LocalStorage
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
    // Atualizar o painel
    carregarTarefas();
}

function ReabrirTarefa(indice) {
    // Verifica se a tarefa existe
    if (!tarefas[indice]) {
        return;
    }
    // Voltar a tarefa para pendente
    tarefas[indice].concluida = false;

    // Voltar a data de conclusão
    delete tarefas[indice].dataConclusao;

    // Salvar no LocalStorage
    localStorage.setItem(
        "tarefas",
        JSON.stringify(tarefas)
    );
    // Atualizar o painel
    carregarTarefas();  
}

function EditarTarefa(indice) {

    let tarefaSelecionada = tarefas[indice];

    if (!tarefaSelecionada) {
        alert("Tarefa não encontrada!");
        return;
    }

    document.getElementById("tarefa").value =
        tarefaSelecionada.descricao;
    document.getElementById("categoria").value =
        tarefaSelecionada.categoria;
    document.getElementById("prioridade").value =
        tarefaSelecionada.prioridade || "Alta";
    document.getElementById("dataVencimento").value =
        tarefaSelecionada.dataVencimento || "";

    indiceEdicao = indice;

    document.getElementById("btnAdicionar").innerText = " 💾 Salvar alterações";
    document.getElementById("btnCancelar").style.display = "inline-block";
    document.getElementById("tarefa").focus();
}

// Função para excluir tarefas
function ExcluirTarefa(indice) {
    tarefas.splice(indice, 1);

    localStorage.setItem(
        "tarefas", 
        JSON.stringify(tarefas)
    );

    carregarTarefas();
}

function CancelarEdicao() {
    // Sair do mod de edição
    indiceEdicao = null;

    // Limpar os campos do formulário
    document.getElementById("tarefa").value = "";
    document.getElementById("categoria").value = "CCNA";
    document.getElementById("prioridade").value = "Alta";
    document.getElementById("dataVencimento").value = "";

    // Restaurar o botão Adicionar
     document.getElementById("btnAdicionar").innerText = "Adicionar";

    // Esconder o botão Cancelar
     document.getElementById("btnCancelar").style.display = "none";   
}

function AtualizarEstatisticasCategoria() {

    let painel = document.getElementById("estatisticasCategoria");

    painel.innerHTML = "<h3>📊 Estatísticas por Categoria</h3>";

    let categorias = ["CCNA", "CONCURSO", "INGLES", "PROGRAMACAO", "OUTROS"];

    for (let categoria of categorias) {
        let tarefasCategoria = tarefas.filter(
            tarefa => tarefa.categoria === categoria  
        );

        let total = tarefasCategoria.length;
        let concluidas = tarefasCategoria.filter(
            tarefa => tarefa.concluida
        ).length;

        let pendentes = total - concluidas;
        let percentual = total > 0
            ? Math.round((concluidas / total) * 100) : 0;

        if (total > 0) {

            painel.innerHTML += `
                <div class="categoria-progresso">
                    <p>
                        <strong>${categoria}</strong>:
                        ${total} tarefas |
                        ✅ ${concluidas} concluídas |
                        ⏳ ${pendentes} pendentes
                    </p>

                    <div class="barra-categoria">
                        <div class="preenchimento-categoria"
                            style="width: ${percentual}%">
                            ${percentual}%
                        </div>
                    </div>
                </div>
            `;
        }
    }
}

function AtualizarAlertasVencimento() {
    let painel = document.getElementById("alertasVencimento");

    let atrasadas = 0;
    let vencemHoje = 0;
    let noPrazo = 0;

    // Obter a data atual
    let hoje = new Date();

    let ano = hoje.getFullYear();
    let mes = String(hoje.getMonth() + 1).padStart(2, "0");
    let dia = String(hoje.getDate()).padStart(2, "0");

    let dataHoje = ano + "-" + mes + "-" + dia;

    // Percorrer todas as tarefas
    for (let tarefa of tarefas) {

        // Ignorar tarefas concluídas ou sem vencimento
        if (tarefa.concluida || !tarefa.dataVencimento) {
            continue;
        }
        if (tarefa.dataVencimento < dataHoje) {
            atrasadas++;
        } else if (tarefa.dataVencimento === dataHoje) {
            vencemHoje++;
        } else {
            noPrazo++;
        }
    }

    // Exibir os alertas
    painel.innerHTML = `
        <div class="quadro-alertas">
            <h3>🔔 Alertas de Vencimento</h3>

            <p>🔴 Atrasadas: ${atrasadas}</p>
            <p>🟡 Vencem hoje: ${vencemHoje}</p>
            <p>🟢 Dentro do prazo: ${noPrazo}</p>
        </div>
    `;
}

/* Carrega as tarefas ao abrir a página */

carregarTarefas();
AtualizarBotaoTema();
