// check if serviceWorker supported or not
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // this line should be un commented on build
    let swUrl;
    let bodyDir = document.getElementsByTagName('body')[0].getAttribute('dir');
    if (bodyDir == 'rtl'){
      swUrl = 'https://web.vodafone.com.eg/ar/sw.js';
    }else if (bodyDir == 'ltr'){
      swUrl = 'https://web.vodafone.com.eg/en/sw.js';
    }
    navigator.serviceWorker.register(swUrl).then(
      function(registration) {
        // comment next line when build
        // navigator.serviceWorker.register('../sw.js').then(function(registration) {
        // Registration was successful
        console.log(
          'ServiceWorker registration successful with scope: ',
          registration.scope
        );
      },
      function(err) {
        // registration failed :(
        console.log('ServiceWorker registration failed: ', err);
      }
    );
  });
}

