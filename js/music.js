/**
 * music.js
 * Background music player. Autoplay ditolak browser modern,
 * sehingga musik hanya dimulai setelah tombol "Open Invitation" ditekan.
 */

let audioEl = null;

function initMusicPlayer() {
  if (!weddingConfig.music.enabled || !weddingConfig.music.source) return;

  audioEl = document.getElementById("bg-audio");
  const toggleBtn = document.getElementById("music-toggle");
  if (!audioEl || !toggleBtn) return;

  audioEl.src = weddingConfig.music.source;
  audioEl.loop = true;

  toggleBtn.addEventListener("click", () => {
    if (audioEl.paused) {
      playMusic();
    } else {
      pauseMusic();
    }
  });
}

function playMusic() {
  if (!audioEl) return;
  audioEl.play().catch(() => {
    /* Diabaikan: browser mungkin tetap menolak autoplay tanpa interaksi langsung. */
  });
  const toggleBtn = document.getElementById("music-toggle");
  if (toggleBtn) {
    toggleBtn.classList.add("is-playing");
    toggleBtn.setAttribute("aria-label", "Jeda musik latar");
  }
}

function pauseMusic() {
  if (!audioEl) return;
  audioEl.pause();
  const toggleBtn = document.getElementById("music-toggle");
  if (toggleBtn) {
    toggleBtn.classList.remove("is-playing");
    toggleBtn.setAttribute("aria-label", "Putar musik latar");
  }
}

function startMusicAfterOpen() {
  const toggleBtn = document.getElementById("music-toggle");
  if (toggleBtn) toggleBtn.classList.add("is-visible");
  playMusic();
}
