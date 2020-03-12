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

// function nudgeOpen(nudgeElement) {
//   nudgeElement.style.marginTop = '0'
// }

// function nudgeClose() {
//   let nudgeTop = document.getElementsByClassName('nudge')[0];
//   nudgeTop.style.marginTop = '-' + nudgeTop.offsetHeight + 'px';
//   setTimeout(function () {
//     nudgeTop.remove();
//   }, 1000)
// }
