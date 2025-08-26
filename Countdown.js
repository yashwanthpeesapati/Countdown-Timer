let countdownInterval;

function startCountdown() {
  let audio = new Audio("Ramayana.mp3");
  let startTime = 51;
  let endTime = 111;
  clearInterval(countdownInterval);
  const target = document.getElementById("datetime").value;
  const countdownDisplay = document.getElementById("countdown-display");
  const endMessage = document.getElementById("end-message");
  if (!target) {
    alert("Please select a valid date and time.");
    return;
  }
  const targetTime = new Date(target).getTime();
  countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const remaining = targetTime - now;
    if (remaining <= 0) {
      audio.currentTime = startTime;
      clearInterval(countdownInterval);
      countdownDisplay.style.display = "none";
      endMessage.innerText = "⏰ Time's up!";
      audio.play();
      audio.addEventListener("timeupdate", function () {
        if (audio.currentTime >= endTime) {
          audio.currentTime = startTime;
          audio.play();
        }
      });
      return;
    }
    const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(
      2,
      "0"
    );
    document.getElementById("seconds").innerText = String(seconds).padStart(
      2,
      "0"
    );
  }, 1000);
}
