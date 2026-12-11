// main.js — PROCESSO PRINCIPAL da Lista de Compras
// A lista já é salva em arquivo. Ainda usa o menu padrão do Electron.

const { app, BrowserWindow, ipcMain, Menu, dialog } = require('electron');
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
  criarMenu(janela);
}

function criarMenu(janela) {
  const modelo = [
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Novo item',
          accelerator: 'CmdOrCtrl+N',
          click: () => janela.webContents.send('menu:novo-item'),
        },
        { type: 'separator' },
        { role: 'quit', label: 'Sair' },
      ],
    },
    { label: 'Lista', submenu: [
      {
        label: 'Limpar comprados',
        accelerator: 'CmdOrCtrl+Shift+L',
        click: () => janela.webContents.send('menu:limpar-comprados'),
      },
    ] },
    { label: 'Exibir', submenu: [
      { role: 'reload', label: 'Recarregar' },
      { role: 'toggleDevTools', label: 'Ferramentas do desenvolvedor' },
    ] },
    { label: 'Ajuda', submenu: [
      {
        label: 'Sobre',
        click: () => dialog.showMessageBox(janela, {
          type: 'info', title: 'Sobre', message: 'Lista de Compras',
          detail: 'Versão 1.0\nProgramação Desktop — IFMA Campus Grajaú',
        }),
      },
    ] },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(modelo));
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
