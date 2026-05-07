const {
  app,
  BrowserWindow,
  ipcMain
} = require('electron');

const path = require('path');

let mainWindow;

let cameraWindow;

/*
|--------------------------------------------------------------------------
| Create Main Window
|--------------------------------------------------------------------------
*/

const createMainWindow = () => {

  mainWindow = new BrowserWindow({

    width: 1200,

    height: 800,

    webPreferences: {

      nodeIntegration: true,

      contextIsolation: false

    }

  });

  /*
  |--------------------------------------------------------------------------
  | Load First Screen
  |--------------------------------------------------------------------------
  */

  mainWindow.loadFile(
    path.join(__dirname, 'app/pages/welcome.html')
  );

  /*
  |--------------------------------------------------------------------------
  | Close Camera Window Too
  |--------------------------------------------------------------------------
  */

  mainWindow.on('closed', () => {

    if (cameraWindow) {

      cameraWindow.close();

    }

    app.quit();

  });

};

/*
|--------------------------------------------------------------------------
| Create Camera Window
|--------------------------------------------------------------------------
*/

const createCameraWindow = () => {

  /*
  |--------------------------------------------------------------------------
  | Prevent Multiple Camera Windows
  |--------------------------------------------------------------------------
  */

  if (cameraWindow) return;

  cameraWindow = new BrowserWindow({

    width: 300,

    height: 220,

    x: 0,

    y: 0,

    frame: false,

    alwaysOnTop: true,

    resizable: false,

    movable: true,

    webPreferences: {

      nodeIntegration: true,

      contextIsolation: false

    }

  });

  /*
  |--------------------------------------------------------------------------
  | Load Camera Page
  |--------------------------------------------------------------------------
  */

  cameraWindow.loadFile(
    path.join(__dirname, 'app/pages/camera.html')
  );

  /*
  |--------------------------------------------------------------------------
  | Reset Window Reference
  |--------------------------------------------------------------------------
  */

  cameraWindow.on('closed', () => {

    cameraWindow = null;

  });

};

/*
|--------------------------------------------------------------------------
| IPC Event
|--------------------------------------------------------------------------
*/

ipcMain.on('start-camera', () => {

  createCameraWindow();

});

/*
|--------------------------------------------------------------------------
| Enable Home Buttons
|--------------------------------------------------------------------------
*/

ipcMain.on('enable-buttons', () => {

  /*
  |--------------------------------------------------------------------------
  | Send Event To Home Window
  |--------------------------------------------------------------------------
  */

  if (mainWindow) {

    mainWindow.webContents.send(
      'buttons-enabled'
    );

  }

});

/*
|--------------------------------------------------------------------------
| App Ready
|--------------------------------------------------------------------------
*/

app.whenReady().then(() => {

  createMainWindow();

});

/*
|--------------------------------------------------------------------------
| Close Entire App
|--------------------------------------------------------------------------
*/

app.on('window-all-closed', () => {

  app.quit();

});