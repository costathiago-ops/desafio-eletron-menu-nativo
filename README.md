# Desafio — Lista de Compras com menu nativo

---

## Objetivo

A Lista de Compras já salva os itens em arquivo, mas ainda usa o menu padrão do Electron, em inglês e sem nenhuma ação do app.

Neste desafio, você vai criar o **menu nativo** da Lista de Compras, com **atalhos de teclado**, e fazer o processo principal **avisar a tela** quando um item do menu for clicado.

---

## Ponto de partida

Descompacte o projeto, entre na pasta e rode:

```bash
npm install
npm start
```

Confira que adicionar, marcar e excluir funcionam, e que a lista volta igual depois de fechar e abrir o app. Olhe o menu atual: **File, Edit, View, Window, Help**. É ele que você vai substituir.

### Estrutura atual

```
projeto_inicial_menu_compras/
├── package.json
├── main.js              processo principal (janela e handlers)
├── preload.js           window.api com carregarItens e salvarItens
├── repositorio.js       leitura e gravação do compras.json
├── resultado.png        print de como vai ficar
├── parte1.png  parte2.png  parte3.png
└── src/
    ├── index.html
    ├── style.css
    └── script.js        a tela
```

Os prints foram tirados no Linux. No Windows e no Mac, o visual do menu e do diálogo é o do sistema de vocês.

---

## Parte 1 — O menu substitui o padrão

### O que deve acontecer

A barra de menu passa a ter, nesta ordem: **Arquivo**, **Lista**, **Exibir** e **Ajuda** (o menu Lista fica vazio até a Parte 3).

- **Arquivo > Sair** fecha o app.
- **Exibir > Recarregar** e **Exibir > Ferramentas do desenvolvedor** continuam funcionando, com os atalhos de sempre.
- **Ajuda > Sobre** abre um diálogo nativo de informação com o título **Sobre**, a mensagem **Lista de Compras** e o detalhe **Versão 1.0** e, na linha de baixo, **Programação Desktop — IFMA Campus Grajaú** (veja `parte1.png`).

### Passos

1. No `main.js`, crie uma função `criarMenu(janela)` que monte o modelo do menu e o instale como menu da aplicação.
2. Chame `criarMenu(janela)` dentro do `criarJanela()`, depois do `loadFile`.
3. Para Sair, Recarregar e Ferramentas do desenvolvedor, use **papéis prontos** do Electron. Não escreva o comportamento à mão.
4. O Sobre é uma ação do processo principal: resolva no próprio `main.js`, sem IPC.

### Teste

Ctrl+R recarrega a tela e Ctrl+Shift+I abre o DevTools (no Mac, Cmd+R e Cmd+Option+I). Arquivo > Sair fecha o app.

---

## Parte 2 — Novo item pelo menu

### O que deve acontecer

- **Arquivo > Novo item**, com o atalho **Ctrl+N** (Cmd+N no Mac), coloca o cursor no campo do nome do item, pronto para digitar.
- Um separador divide **Novo item** de **Sair** (veja `parte2.png`).

### Passos

1. No menu, o item **Novo item** usa o canal `'menu:novo-item'` para **avisar a tela**.
2. No `preload.js`, exponha `aoPedirNovoItem(funcao)`, que fica escutando esse canal e chama a função recebida quando o aviso chegar.
3. No `script.js`, crie a função nomeada `onNovoItem`, que coloca o foco no campo do nome, e entregue-a ao `window.api` **uma única vez**, ao abrir a tela.

### Teste

Clique na lista para tirar o foco do campo. Aperte Ctrl+N: o cursor volta para o campo do nome.

---

## Parte 3 — Limpar comprados

### O que deve acontecer

- **Lista > Limpar comprados**, com o atalho **Ctrl+Shift+L**, remove de uma vez todos os itens marcados como comprados.
- A tela é atualizada, o rodapé mostra o novo total, e a lista **é gravada no arquivo** (veja `parte3.png`).

### Passos

1. Use o canal `'menu:limpar-comprados'` e exponha `aoPedirLimparComprados(funcao)` no preload.
2. No `script.js`, crie a função nomeada `onLimparComprados`. Ela monta uma lista nova só com os itens que **não** foram comprados, coloca essa lista no lugar da antiga, redesenha a tela e grava.

### Teste

Marque dois itens, use Ctrl+Shift+L, feche o app e abra de novo: os itens comprados não voltam.



