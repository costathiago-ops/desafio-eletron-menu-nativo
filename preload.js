// preload.js — a ponte entre a tela e o processo principal

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  carregarItens: () => ipcRenderer.invoke('compras:carregar'),
  salvarItens: (itens) => ipcRenderer.invoke('compras:salvar', itens),
});
