// Simple countdown timer for visual urgency (2 hours rolling)
(function () {
  var end = new Date(Date.now() + 2 * 60 * 60 * 1000);
  function pad(n){ return (n<10?'0':'') + n; }
  function tick(){
    var now = new Date();
    var diff = Math.max(0, end - now);
    var h = Math.floor(diff / 3600000);
    var m = Math.floor((diff % 3600000) / 60000);
    var s = Math.floor((diff % 60000) / 1000);
    var H = document.getElementById('t-h');
    var M = document.getElementById('t-m');
    var S = document.getElementById('t-s');
    if (H && M && S) { H.textContent = pad(h); M.textContent = pad(m); S.textContent = pad(s); }
    if (diff <= 0) { end = new Date(Date.now() + 2 * 60 * 60 * 1000); }
  }
  tick();
  setInterval(tick, 1000);
})();