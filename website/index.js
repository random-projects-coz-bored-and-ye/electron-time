const clock = document.getElementById('clock');

function updateTime() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString(); // just time
}

// Update immediately and then every 1 sec
updateTime();
setInterval(updateTime, 1000);
