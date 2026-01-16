// Script simples para deixar o player mais "vivo" e humanizado

const playPauseBtn = document.getElementById("playPauseBtn");
const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");
const currentTimeLabel = document.getElementById("currentTime");
const totalTimeLabel = document.getElementById("totalTime");

// Tempo total fictício em segundos (3:25)
const totalSeconds = 3 * 60 + 25;
let isPlaying = false;
let currentSeconds = 0;
let intervalId = null;

// Atualiza o texto do tempo de forma amigável
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + ":" + String(s).padStart(2, "0");
}

// Simulação de play/pause
function togglePlayPause() {
  if (!isPlaying) {
    isPlaying = true;
    playPauseBtn.textContent = "⏸";
    intervalId = setInterval(() => {
      if (currentSeconds < totalSeconds) {
        currentSeconds++;
        currentTimeLabel.textContent = formatTime(currentSeconds);
        const progressValue = Math.floor((currentSeconds / totalSeconds) * 100);
        progressBar.value = progressValue;
      } else {
        clearInterval(intervalId);
        isPlaying = false;
        playPauseBtn.textContent = "▶";
      }
    }, 1000);
  } else {
    isPlaying = false;
    playPauseBtn.textContent = "▶";
    clearInterval(intervalId);
  }
}

// Permite o usuário arrastar a barra e "pular" o tempo
function handleProgressChange(event) {
  const value = Number(event.target.value);
  currentSeconds = Math.floor((value / 100) * totalSeconds);
  currentTimeLabel.textContent = formatTime(currentSeconds);
}

// Volume fictício apenas para feedback visual
function handleVolumeChange(event) {
  const value = Number(event.target.value);
  const volumeIcon = document.querySelector(".volume-icon");

  if (!volumeIcon) return;

  if (value === 0) {
    volumeIcon.textContent = "🔇";
  } else if (value < 40) {
    volumeIcon.textContent = "🔈";
  } else if (value < 80) {
    volumeIcon.textContent = "🔉";
  } else {
    volumeIcon.textContent = "🔊";
  }
}

// Inicialização
totalTimeLabel.textContent = formatTime(totalSeconds);
currentTimeLabel.textContent = formatTime(currentSeconds);

if (playPauseBtn) {
  playPauseBtn.addEventListener("click", togglePlayPause);
}

if (progressBar) {
  progressBar.addEventListener("input", handleProgressChange);
}

if (volumeBar) {
  volumeBar.addEventListener("input", handleVolumeChange);
}
