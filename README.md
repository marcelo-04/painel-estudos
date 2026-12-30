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

### 📝 Gerenciamento de Tarefas
- ✅ Adicionar, editar e excluir tarefas
- ✅ Concluir e reabrir tarefas
- ✅ Cancelar edições sem salvar alterações
- ✅ Organizar tarefas por categorias
- ✅ Definir prioridades (Alta, Média e Baixa)
- ✅ Ordenar tarefas automaticamente por prioridade
- ✅ Definir datas de vencimento e visualizar indicadores de prazo

### 🔎 Pesquisa e Organização
- ✅ Pesquisar tarefas por texto
- ✅ Filtrar tarefas por categoria
- ✅ Categorias disponíveis: CCNA, Concurso, Inglês, Programação e Outros

### 📊 Estatísticas e Progresso
- ✅ Estatísticas gerais de tarefas
- ✅ Contagem de tarefas concluídas e pendentes
- ✅ Estatísticas individuais por categoria
- ✅ Barra de progresso geral
- ✅ Barras de progresso por categoria
- ✅ Atualização automática dos indicadores

### 🎨 Personalização
- ✅ Alternar entre tema claro e escuro
- ✅ Salvar a preferência de tema no navegador

### 💾 Armazenamento e Backup
- ✅ Armazenar tarefas no LocalStorage
- ✅ Preservar tarefas após atualizar a página
- ✅ Exportar tarefas para arquivos JSON
- ✅ Importar tarefas de arquivos JSON
- ✅ Validar arquivos antes da importação

### 🔔 Alertas de Vencimento
- ✅ Identificação automática de tarefas atrasadas
- ✅ Alertas para tarefas que vencem hoje
- ✅ Contagem de tarefas dentro do prazo
- ✅ Atualização automática ao concluir tarefas
- ✅ Tarefas concluídas não geram alertas
- ✅ Compatibilidade com temas claro e escuro
- ✅ Layout responsivo para dispositivos móveis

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
- [x] Data de vencimento das tarefas
- [x] Destaque automático para tarefas atrasadas
- [x] Estatísticas por categoria
- [x] Layout responsivo aprimorado
- [x] Barras de progresso por categoria
- [ ] Sincronização automática entre dispositivos
- [ ] Integração futura com banco de dados

## 🔄 Versionamento

Projeto versionado com Git e hospedado no GitHub.

## 👨‍💻 Autor

Desenvolvido pelo DEV @Marcelo Alves Nogueira
