// // check if serviceWorker supported or not
// if ('serviceWorker' in navigator) {
//   window.addEventListener('load', function() {
//     // this line should be un commented on build
//     navigator.serviceWorker.register('../sw.js').then(
//       function(registration) {
//         // comment next line when build
//         // navigator.serviceWorker.register('../sw.js').then(function(registration) {
//         // Registration was successful
//         console.log(
//           'ServiceWorker registration successful with scope: ',
//           registration.scope
//         );
//       },
//       function(err) {
//         // registration failed :(
//         console.log('ServiceWorker registration failed: ', err);
//       }
//     );
//   });
// }
//
