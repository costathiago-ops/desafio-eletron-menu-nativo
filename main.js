// main.js — PROCESSO PRINCIPAL da Lista de Compras
// A lista já é salva em arquivo. Ainda usa o menu padrão do Electron.

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const repositorio = require('./repositorio.js');

function criarJanela() {
  const janela = new BrowserWindow({
    width: 720,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  janela.loadFile(path.join(__dirname, 'src', 'index.html'));
}

// Os handles só recebem o pedido e delegam ao repositório.
ipcMain.handle('compras:carregar', async () => {
  return repositorio.carregar();
});

ipcMain.handle('compras:salvar', async (evento, itens) => {
  await repositorio.salvar(itens);
});

app.whenReady().then(() => {
  console.log('[main] arquivo de dados:', repositorio.caminhoDoArquivo());
  criarJanela();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
