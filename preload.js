// preload.js — a ponte entre a tela e o processo principal

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  carregarItens: () => ipcRenderer.invoke('compras:carregar'),
  salvarItens: (itens) => ipcRenderer.invoke('compras:salvar', itens),
  aoPedirNovoItem: (funcao) => ipcRenderer.on('menu:novo-item', funcao),
  aoPedirLimparComprados: (funcao) => ipcRenderer.on('menu:limpar-comprados', funcao),
});
