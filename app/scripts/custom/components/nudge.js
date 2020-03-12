// Handle Nudge
function handleNudge(nudgeElement) {
  let nudgeHeight = nudgeElement.height();

  nudgeElement.css('margin-top', `-${nudgeHeight}px`);

  setTimeout(function () {
    nudgeElement.removeClass('nudge-temp');
    nudgeElement.addClass('nudge-transition');
  }, 0)

  setTimeout(function () {
    nudgeOpen(nudgeElement);
  }, 1500)
}

function nudgeOpen(nudgeElement) {
  nudgeElement.css('margin-top', 0);
}

function nudgeClose(myElement) {
  let myNudge = $(myElement).closest('.nudge.nudge-top');
  let myNudgeHeight = myNudge.height();

  myNudge.css('margin-top', `-${myNudgeHeight}px`);

  setTimeout(function () {
    myNudge.remove();
  }, 1000)
}

// function handleNudge(nudgeElement) {
//   if (nudgeElement.classList.contains('nudge-top')) {
//     nudgeElement.style.marginTop = '-' + nudgeElement.offsetHeight + 'px';
//     setTimeout(function () {
//       nudgeOpen(nudgeElement);
//     }, 1500)
//   }
// }


function nudgeTopReplacement(){
  if (document.getElementById('js-nudge-top')){
    let nudgeTop = document.getElementById('js-nudge-top');
    document.getElementById('js-nudge-top-header').innerHTML = nudgeTop.innerHTML;
    nudgeTop.remove();
  }
}

// function nudgeTopReplacement(){
//   let nudgeTop = $('#js-nudge-top');
//   let nudgeTopFinal = $('#js-nudge-top-header');
//   nudgeTopFinal.append(nudgeTop.html());
//   nudgeTop.remove();
// }
// function nudgeClose() {
//   let nudgeTop = document.getElementsByClassName('nudge')[0];
//   nudgeTop.style.marginTop = '-' + nudgeTop.offsetHeight + 'px';
//   setTimeout(function () {
//     nudgeTop.remove();
//   }, 1000)
// }
