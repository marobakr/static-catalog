// Handle Nudge
function handleNudge(nudgeDome) {
  if (nudgeDome.classList.contains('nudge-top')) {
    nudgeDome.style.marginTop = '-' + nudgeDome.offsetHeight + 'px';
    setTimeout(function () {
      nudgeOpen(nudgeDome);
    }, 1500)
  }
}

function nudgeOpen(nudgeDome) {
  nudgeDome.style.marginTop = '0'
}

function nudgeClose() {
  let nudgeTop = document.getElementsByClassName('nudge')[0];
  nudgeTop.style.marginTop = '-' + nudgeTop.offsetHeight + 'px';
  setTimeout(function () {
    nudgeTop.remove();
  }, 1000)
}