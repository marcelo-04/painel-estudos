# 📚 Painel de Estudos

Aplicação web desenvolvida para auxiliar na organização e acompanhamento dos estudos de:

- CCNA
- Concurso
- Inglês
- Programação
- Outros

## 🌐 Acesse o Projeto

[Painel de Estudos Online](https://marcelo-04.github.io/painel-estudos/)

## 🚀 Funcionalidades

- ✅ Adicionar tarefas
- ✅ Excluir tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Categorizar tarefas
- ✅ Definir prioridades (Alta, Média e Baixa)
- ✅ Ordenar tarefas automaticamente por prioridade
- ✅ Filtrar tarefas por categoria
- ✅ Pesquisar tarefas por texto
- ✅ Estatísticas em tempo real
- ✅ Barra de progresso de conclusão
- ✅ Alternar entre tema claro e escuro
- ✅ Persistência de tarefas com LocalStorage
- ✅ Persistência do tema selecionado
- ✅ Exportar tarefas para JSON
- ✅ Importar tarefas de arquivos JSON
- ✅ Validar arquivos antes da importação
- ✅ Cadastro, edição e exclusão de tarefas
- ✅ Conclusão e reabertura de tarefas
- ✅ Cancelamento de edição sem salvar alterações
- ✅ Organização por categorias (CCNA, Concurso, Inglês, Programação e Outros)
- ✅ Definição de prioridades
- ✅ Datas de vencimento e indicadores de prazo
- ✅ Pesquisa e filtros de tarefas
- ✅ Estatísticas gerais de tarefas
- ✅ Estatísticas individuais por categoria
- ✅ Barras de progresso geral e por categoria
- ✅ Tema claro e escuro
- ✅ Armazenamento local com LocalStorage
- ✅ Exportação e importação de tarefas em JSON

## 📊 Acompanhamento de Progresso

O Painel de Estudos permite acompanhar a evolução dos estudos
por meio de indicadores automáticos.

### Estatísticas gerais
- Total de tarefas cadastradas
- Quantidade de tarefas concluídas
- Quantidade de tarefas pendentes
- Percentual geral de conclusão

### Estatísticas por categoria
- Total de tarefas em cada categoria
- Quantidade de tarefas concluídas e pendentes
- Barra de progresso individual
- Percentual de conclusão por categoria

Os indicadores são atualizados automaticamente quando
uma tarefa é concluída ou reaberta.

## 📊 Funcionalidades do Dashboard

O sistema calcula automaticamente:

- Total de tarefas
- Tarefas concluídas
- Tarefas pendentes
- Percentual de progresso

Exemplo:

```text
Total: 10
Concluídas: 7
Pendentes: 3
Progresso: 70%
```

## 🛠 Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Git
- GitHub

## 📂 Estrutura do Projeto

```text
painel-estudos/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🌙 Tema Escuro

O sistema permite alternar entre tema claro e escuro.

A preferência é armazenada automaticamente no navegador e restaurada ao abrir o projeto novamente.

## 💾 Armazenamento de Dados

As tarefas são armazenadas no LocalStorage do navegador.

Isso permite preservar as informações mesmo após atualizar
ou fechar a página.

Os dados não são sincronizados automaticamente entre
computadores ou navegadores diferentes.

Para transferir tarefas entre dispositivos, utilize os
recursos de exportação e importação em JSON.

## 💾 Backup e Restauração

O Painel de Estudos permite criar backups das tarefas
e restaurá-las em outro navegador ou computador.

### 📤 Exportar tarefas

1. Clique em **Exportar tarefas**.
2. O navegador fará o download do arquivo `tarefas.json`.
3. Guarde esse arquivo como backup.

### 📥 Importar tarefas

1. Clique em **Importar tarefas**.
2. Selecione um arquivo JSON válido.
3. Confirme a substituição das tarefas existentes.
4. As tarefas serão carregadas e salvas no LocalStorage.

**Atenção:** a importação substitui todas as tarefas
existentes no navegador atual.

O arquivo JSON preserva:
- Categoria
- Descrição
- Prioridade
- Status de conclusão

## 🚧 Melhorias Futuras

- [x] Busca de tarefas
- [x] Ordenação por prioridade
- [x] Exportação de tarefas em JSON
- [x] Importação de tarefas em JSON
- [x] Publicação no GitHub Pages
- [ ] Data de vencimento das tarefas
- [ ] Destaque automático para tarefas atrasadas
- [ ] Estatísticas por categoria
- [ ] Layout responsivo aprimorado
- [ ] Sincronização automática entre dispositivos
- [ ] Integração futura com banco de dados

## 🔄 Versionamento

Projeto versionado com Git e hospedado no GitHub.

## 👨‍💻 Autor

Desenvolvido pelo DEV @Marcelo Alves Nogueira
