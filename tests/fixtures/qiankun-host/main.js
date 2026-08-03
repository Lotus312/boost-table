import { loadMicroApp } from 'qiankun';

const validation = {
  version: '2.10.16',
  status: 'LOADING',
  error: null,
};

window.__QIANKUN_VALIDATION__ = validation;

const microApp = loadMicroApp(
  {
    name: 'boostTablePrototype',
    entry: {
      html: '<div id="app"></div>',
      scripts: ['http://127.0.0.1:5191/boost-table-prototype.umd.js'],
      styles: ['http://127.0.0.1:5191/style.css'],
    },
    container: '#micro-container',
  },
  {
    sandbox: {
      experimentalStyleIsolation: true,
    },
  }
);

validation.microApp = microApp;

microApp.mountPromise
  .then(() => {
    validation.status = microApp.getStatus();
  })
  .catch((error) => {
    validation.status = microApp.getStatus();
    validation.error = error instanceof Error ? error.message : String(error);
  });
