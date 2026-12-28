const playBtn = document.getElementById("play-btn");
let ctx = null;
let osc = null;
let gain = null;
let playing = false;

playBtn?.addEventListener("click", () => {
  if (!playing) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ctx = ctx || new AudioCtx();
    osc = ctx.createOscillator();
    gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.value = 432;
    gain.gain.value = 0.03;

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    playing = true;
    playBtn.textContent = "Pausar vista previa 432 Hz";
  } else {
    osc?.stop();
    playing = false;
    playBtn.textContent = "Escuchar Forest Night (432 Hz)";
  }
});