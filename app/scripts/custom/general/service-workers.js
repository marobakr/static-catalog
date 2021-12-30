// check if serviceWorker supported or not
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('./sw.js', {scope: '/'}).then(reg => {

      reg.installing;
      reg.waiting;
      reg.active;
      reg.update();

      reg.addEventListener('updatefound', () => {
        console.log('updatefound');
        const newWorker = reg.installing;

        newWorker.state;
      });
    });
  });
}

