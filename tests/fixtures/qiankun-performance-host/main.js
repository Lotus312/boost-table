import { loadMicroApp } from 'qiankun';

const validation = {
  version: '2.10.16',
  status: 'LOADING',
  error: null,
  api: null,
};

window.__QIANKUN_PERFORMANCE__ = validation;

const microApp = loadMicroApp(
  {
    name: 'boostTablePerformance',
    entry: {
      html: '<div id="performance-app"></div>',
      scripts: ['http://127.0.0.1:5193/boost-table-performance.umd.js'],
      styles: ['http://127.0.0.1:5193/style.css'],
    },
    container: '#micro-container',
    props: {
      onPerformanceReady(api) {
        validation.api = api;
      },
    },
  },
  {
    sandbox: {
      experimentalStyleIsolation: true,
    },
  },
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
