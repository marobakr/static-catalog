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


function nudgeTopReplacement(){
  let nudgeTop = $('#js-nudge-top');
  let nudgeTopFinal = $('#js-nudge-top-header');

  nudgeTopFinal.append(nudgeTop.html());
  nudgeTop.remove();
}